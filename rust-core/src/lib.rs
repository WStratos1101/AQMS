// AQMS (MacSkua iOS) In-process Ruffle/Metal staticlib host
// Built on Ruffle (MIT/Apache-2.0) and skua-mugetsu (GPL-3.0).
// iOS port contributions: Wstratos & Nguyen Gia Bao.

use futures::executor::LocalPool;
use futures::task::LocalSpawnExt;
use ruffle_common::duration::FloatDuration;
use ruffle_core::backend::navigator::{OwnedFuture, SocketMode};
use ruffle_core::context::UpdateContext;
use ruffle_core::events::{
    KeyDescriptor, LogicalKey, MouseButton, MouseWheelDelta, NamedKey, PlayerEvent, TextControlCode,
};
use ruffle_core::external::{ExternalInterfaceProvider, Value as ExternalValue};
use ruffle_core::{LoadBehavior, Player, PlayerBuilder};
use ruffle_frontend_utils::backends::navigator::{
    ExternalNavigatorBackend, FutureSpawner, NavigatorInterface,
};
use ruffle_frontend_utils::backends::storage::DiskStorageBackend;
use ruffle_frontend_utils::content::{ContentDescriptor, PlayingContent};
use ruffle_render::quality::StageQuality;
use ruffle_render_wgpu::backend::{WgpuRenderBackend, create_wgpu_instance, request_adapter_and_device};
use ruffle_render_wgpu::descriptors::Descriptors;
use ruffle_render_wgpu::target::SwapChainTarget;
use serde_json::{Map, Number, Value as Json};
use std::collections::HashSet;
use std::ffi::{CStr, CString, c_char, c_void};
use std::fs::{File, OpenOptions};
use std::io::{self, Write};
#[cfg(unix)]
use std::os::unix::fs::OpenOptionsExt;
use std::path::{Path, PathBuf};
use std::rc::Rc;
use std::sync::{Arc, Mutex};
use std::time::{Duration, Instant};
use tokio::runtime::Runtime;
use url::Url;

pub type AqmsEventCallback =
    Option<extern "C" fn(user_data: *mut c_void, event_name: *const c_char, args_json: *const c_char)>;

struct CallbackTarget {
    cb: AqmsEventCallback,
    user_data: usize,
    log_file: Mutex<Option<File>>,
}

unsafe impl Send for CallbackTarget {}
unsafe impl Sync for CallbackTarget {}

fn scrub_log_secrets(input: &str) -> String {
    let lower = input.to_ascii_lowercase();
    if lower.contains("\"pass\"")
        || lower.contains("\"password\"")
        || lower.contains("\"strtoken\"")
        || lower.contains("\"stoken\"")
        || lower.contains("<pword>")
        || lower.contains("%login%")
    {
        return "[REDACTED_CREDENTIALS]".to_string();
    }
    input.to_string()
}

fn open_private_log(path: &Path) -> io::Result<File> {
    let mut opts = OpenOptions::new();
    opts.create(true).append(true);
    #[cfg(unix)]
    opts.mode(0o600);
    opts.open(path)
}

impl CallbackTarget {
    fn emit(&self, event: &str, args: &[Json]) {
        let serialized = serde_json::to_string(args).unwrap_or_else(|_| "[]".to_string());

        if !matches!(event, "packetFromServer" | "pext" | "packet")
            && let Ok(mut guard) = self.log_file.lock()
            && let Some(file) = guard.as_mut()
        {
            let cleaned = scrub_log_secrets(&serialized);
            let snippet = if cleaned.len() > 300 {
                let mut end = 300;
                while end > 0 && !cleaned.is_char_boundary(end) {
                    end -= 1;
                }
                &cleaned[..end]
            } else {
                &cleaned
            };
            let _ = writeln!(file, "[{event}] {snippet}");
            let _ = file.flush();
        }
        let Some(cb) = self.cb else { return };
        let Ok(c_event) = CString::new(event) else {
            return;
        };
        let Ok(c_args) = CString::new(serialized) else {
            return;
        };
        cb(self.user_data as *mut c_void, c_event.as_ptr(), c_args.as_ptr());
    }
}

struct AqmsExternalInterface {
    target: Arc<CallbackTarget>,
}

impl ExternalInterfaceProvider for AqmsExternalInterface {
    fn call_method(
        &self,
        _context: &mut UpdateContext<'_>,
        name: &str,
        args: &[ExternalValue],
    ) -> ExternalValue {
        match (name, args) {
            ("skuaCall", [ExternalValue::String(event), rest @ ..]) => {
                let json_args: Vec<Json> = match rest.first() {
                    Some(ExternalValue::List(list)) => list.iter().map(external_to_json).collect(),
                    _ => Vec::new(),
                };
                self.target.emit(event, &json_args);
            }
            (event, rest) => {
                let json_args: Vec<Json> = rest.iter().map(external_to_json).collect();
                self.target.emit(event, &json_args);
            }
        }
        ExternalValue::Undefined
    }

    fn on_callback_available(&self, _name: &str) {}

    fn get_id(&self) -> Option<String> {
        None
    }
}

#[derive(Clone)]
struct LocalPoolSpawner {
    spawner: futures::executor::LocalSpawner,
    log_target: Arc<CallbackTarget>,
}

impl<E: std::error::Error + 'static> FutureSpawner<E> for LocalPoolSpawner {
    fn spawn(&self, future: OwnedFuture<(), E>) {
        let log_target = self.log_target.clone();
        let wrapped = async move {
            if let Err(e) = future.await {
                let msg = format!("async error: {e}");
                log_target.emit("__log", &[Json::String(msg)]);
            }
        };
        let _ = self.spawner.spawn_local(wrapped);
    }
}

#[derive(Clone)]
struct IosNavigatorInterface;

impl NavigatorInterface for IosNavigatorInterface {
    fn navigate_to_website(&self, _url: Url) {}

    async fn open_file(&self, path: &Path) -> io::Result<File> {
        let owned = path.to_path_buf();
        tokio::task::spawn_blocking(move || File::open(owned))
            .await
            .map_err(io::Error::other)?
    }

    async fn confirm_socket(&self, _host: &str, _port: u16) -> bool {

        true
    }
}

pub struct AqmsPlayer {
    player: Arc<Mutex<Player>>,
    local_pool: LocalPool,
    _runtime: Runtime,
    log_target: Arc<CallbackTarget>,
    headless: bool,
    interpolation: bool,
    target_fps: f64,
    last_tick: Instant,
    last_render: Instant,
    last_trim: Instant,
    fps_window_start: Instant,
    fps_window_frames: u32,
    measured_fps: f64,
    max_dim: u32,
    tick_count: u64,
    last_text_focus: i32,
}

fn query_text_focus(p: &mut Player) -> i32 {
    p.mutate_with_update_context(|ctx| {
        if let Some(et) = ctx.focus_tracker.get_as_edit_text()
            && et.is_editable()
        {
            return if et.is_password() { 2 } else { 1 };
        }
        0
    })
}

fn ascii_to_physical_key(ch: char) -> ruffle_core::events::PhysicalKey {
    use ruffle_core::events::PhysicalKey;
    match ch.to_ascii_lowercase() {
        'a' => PhysicalKey::KeyA,
        'b' => PhysicalKey::KeyB,
        'c' => PhysicalKey::KeyC,
        'd' => PhysicalKey::KeyD,
        'e' => PhysicalKey::KeyE,
        'f' => PhysicalKey::KeyF,
        'g' => PhysicalKey::KeyG,
        'h' => PhysicalKey::KeyH,
        'i' => PhysicalKey::KeyI,
        'j' => PhysicalKey::KeyJ,
        'k' => PhysicalKey::KeyK,
        'l' => PhysicalKey::KeyL,
        'm' => PhysicalKey::KeyM,
        'n' => PhysicalKey::KeyN,
        'o' => PhysicalKey::KeyO,
        'p' => PhysicalKey::KeyP,
        'q' => PhysicalKey::KeyQ,
        'r' => PhysicalKey::KeyR,
        's' => PhysicalKey::KeyS,
        't' => PhysicalKey::KeyT,
        'u' => PhysicalKey::KeyU,
        'v' => PhysicalKey::KeyV,
        'w' => PhysicalKey::KeyW,
        'x' => PhysicalKey::KeyX,
        'y' => PhysicalKey::KeyY,
        'z' => PhysicalKey::KeyZ,
        '0' | ')' => PhysicalKey::Digit0,
        '1' | '!' => PhysicalKey::Digit1,
        '2' | '@' => PhysicalKey::Digit2,
        '3' | '#' => PhysicalKey::Digit3,
        '4' | '$' => PhysicalKey::Digit4,
        '5' | '%' => PhysicalKey::Digit5,
        '6' | '^' => PhysicalKey::Digit6,
        '7' | '&' => PhysicalKey::Digit7,
        '8' | '*' => PhysicalKey::Digit8,
        '9' | '(' => PhysicalKey::Digit9,
        ' ' => PhysicalKey::Space,
        '-' | '_' => PhysicalKey::Minus,
        '=' | '+' => PhysicalKey::Equal,
        '[' | '{' => PhysicalKey::BracketLeft,
        ']' | '}' => PhysicalKey::BracketRight,
        '\\' | '|' => PhysicalKey::Backslash,
        ';' | ':' => PhysicalKey::Semicolon,
        '\'' | '"' => PhysicalKey::Quote,
        ',' | '<' => PhysicalKey::Comma,
        '.' | '>' => PhysicalKey::Period,
        '/' | '?' => PhysicalKey::Slash,
        '`' | '~' => PhysicalKey::Backquote,
        _ => PhysicalKey::Unknown,
    }
}

fn sync_text_focus(last_text_focus: &mut i32, log_target: &CallbackTarget, p: &mut Player) {
    let focus = query_text_focus(p);
    if focus != *last_text_focus {
        *last_text_focus = focus;
        log_target.emit(
            "__textFocusChanged",
            &[Json::Bool(focus != 0), Json::Bool(focus == 2)],
        );
    }
}

fn trim_player_memory(p: &mut Player, thorough: bool) {
    if thorough {
        let _ = p.free_unused_libraries_now();
    }
    let _ = ruffle_core::evict_unused_shapes(30);
    ruffle_render_wgpu::render_thread::with_wgpu_backend(
        p.renderer_mut(),
        |r: &mut WgpuRenderBackend<SwapChainTarget>| r.aqw_trim_memory(),
    );
}

fn cstr_to_string(ptr: *const c_char) -> Option<String> {
    if ptr.is_null() {
        return None;
    }
    unsafe { CStr::from_ptr(ptr).to_str().ok().map(|s| s.to_owned()) }
}

fn external_to_json(val: &ExternalValue) -> Json {
    match val {
        ExternalValue::Undefined | ExternalValue::Null => Json::Null,
        ExternalValue::Bool(b) => Json::Bool(*b),
        ExternalValue::Number(n) => Number::from_f64(*n).map(Json::Number).unwrap_or(Json::Null),
        ExternalValue::String(s) => Json::String(s.clone()),
        ExternalValue::Object(map) => {
            let mut out = Map::with_capacity(map.len());
            for (k, v) in map {
                out.insert(k.clone(), external_to_json(v));
            }
            Json::Object(out)
        }
        ExternalValue::List(list) => Json::Array(list.iter().map(external_to_json).collect()),
    }
}

fn json_to_external(val: &Json) -> ExternalValue {
    match val {
        Json::Null => ExternalValue::Null,
        Json::Bool(b) => ExternalValue::Bool(*b),
        Json::Number(n) => ExternalValue::Number(n.as_f64().unwrap_or(0.0)),
        Json::String(s) => ExternalValue::String(s.clone()),
        Json::Array(arr) => ExternalValue::List(arr.iter().map(json_to_external).collect()),
        Json::Object(map) => ExternalValue::Object(
            map.iter()
                .map(|(k, v)| (k.clone(), json_to_external(v)))
                .collect(),
        ),
    }
}

#[unsafe(no_mangle)]
pub unsafe extern "C" fn aqms_player_create(
    metal_layer: *mut c_void,
    width: u32,
    height: u32,
    scale_factor: f64,
    swf_path: *const c_char,
    save_dir: *const c_char,
    cache_dir: *const c_char,
    callback: AqmsEventCallback,
    user_data: *mut c_void,
) -> *mut AqmsPlayer {
    if metal_layer.is_null() {
        return std::ptr::null_mut();
    }

    unsafe {
        std::env::set_var("RUFFLE_SHARP_SNAPSHOTS", "0");
        std::env::set_var("RUFFLE_FLASH_AA", "1");
    }
    ruffle_core::frame_interpolation::set_enabled(true);
    let Some(swf_path_str) = cstr_to_string(swf_path) else {
        return std::ptr::null_mut();
    };
    let save_path = cstr_to_string(save_dir)
        .map(PathBuf::from)
        .unwrap_or_else(std::env::temp_dir);
    let _cache_path = cstr_to_string(cache_dir)
        .map(PathBuf::from)
        .unwrap_or_else(std::env::temp_dir);

    let _ = std::fs::create_dir_all(&save_path);

    let swf_url = match Url::from_file_path(&swf_path_str) {
        Ok(u) => u,
        Err(_) => return std::ptr::null_mut(),
    };

    let w = width.max(1);
    let h = height.max(1);
    let dpr = if scale_factor.is_finite() && scale_factor > 0.0 {
        scale_factor
    } else {
        2.0
    };

    let runtime = match tokio::runtime::Builder::new_multi_thread()
        .worker_threads(2)
        .enable_all()
        .build()
    {
        Ok(rt) => rt,
        Err(_) => return std::ptr::null_mut(),
    };
    let _rt_guard = runtime.enter();

    let instance = create_wgpu_instance(
        wgpu::Backends::METAL,
        wgpu::BackendOptions::default(),
        None,
    );

    let surface = match unsafe {
        instance.create_surface_unsafe(wgpu::SurfaceTargetUnsafe::CoreAnimationLayer(metal_layer))
    } {
        Ok(s) => s,
        Err(_) => return std::ptr::null_mut(),
    };

    let log_file_path = save_path.parent().unwrap_or(&save_path).join("aqms_debug.log");

    if let Ok(meta) = std::fs::metadata(&log_file_path)
        && meta.len() > 512 * 1024
    {
        let _ = std::fs::write(&log_file_path, b"");
    }
    let panic_log_path = log_file_path.clone();
    std::panic::set_hook(Box::new(move |info| {
        if let Ok(mut f) = open_private_log(&panic_log_path) {
            let _ = writeln!(f, "[__panic] {info}");
            let _ = f.flush();
        }
    }));

    let (adapter, device, queue) = match runtime.block_on(request_adapter_and_device(
        wgpu::Backends::METAL,
        &instance,
        Some(&surface),
        wgpu::PowerPreference::HighPerformance,
    )) {
        Ok(res) => res,
        Err(e) => {
            if let Ok(mut f) = open_private_log(&log_file_path) {
                let _ = writeln!(f, "[__error] request_adapter_and_device failed: {e}");
            }
            return std::ptr::null_mut();
        }
    };

    let max_dim = device.limits().max_texture_dimension_2d.max(1);
    let safe_w = w.clamp(1, max_dim);
    let safe_h = h.clamp(1, max_dim);

    let target = SwapChainTarget::new(surface, &adapter, (safe_w, safe_h), &device);
    let descriptors = Arc::new(Descriptors::new(instance, adapter, device, queue));
    let renderer = match WgpuRenderBackend::new(descriptors, target) {
        Ok(r) => r,
        Err(_) => return std::ptr::null_mut(),
    };

    let log_file = open_private_log(&log_file_path).ok();
    let cb_target = Arc::new(CallbackTarget {
        cb: callback,
        user_data: user_data as usize,
        log_file: Mutex::new(log_file),
    });
    cb_target.emit("__log", &[Json::String(format!("loading swf: {swf_url} ({safe_w}x{safe_h} @{dpr:.1}x)"))]);

    let local_pool = LocalPool::new();
    let spawner = LocalPoolSpawner {
        spawner: local_pool.spawner(),
        log_target: cb_target.clone(),
    };
    let content = Rc::new(PlayingContent::DirectFile(ContentDescriptor {
        url: swf_url.clone(),
        root_content_path: PathBuf::from(&swf_path_str).parent().map(Path::to_path_buf),
    }));
    let navigator = ExternalNavigatorBackend::new(
        swf_url.clone(),
        Some(Url::parse("https://game.aq.com/game/").unwrap()),
        None,
        spawner,
        None,
        false,
        HashSet::new(),
        SocketMode::Allow,
        content,
        IosNavigatorInterface,
    );

    let storage = DiskStorageBackend::new(save_path);
    let ext_provider = AqmsExternalInterface {
        target: cb_target.clone(),
    };

    let player = PlayerBuilder::new()
        .with_renderer(renderer)
        .with_navigator(navigator)
        .with_storage(Box::new(storage))
        .with_external_interface(Box::new(ext_provider))
        .with_quality(StageQuality::High)
        .with_load_behavior(LoadBehavior::Streaming)
        .with_letterbox(ruffle_core::config::Letterbox::On)
        .with_spoofed_url(Some("https://game.aq.com/game/".to_string()))
        .with_page_url(Some("https://game.aq.com/game/".to_string()))
        .with_player_version(Some(32))
        .with_max_execution_duration(Duration::from_secs(15))
        .with_autoplay(true)
        .build();

    {
        let mut p = player.lock().unwrap();
        p.set_viewport_dimensions(ruffle_render::backend::ViewportDimensions {
            width: safe_w,
            height: safe_h,
            scale_factor: dpr,
        });
        p.handle_event(PlayerEvent::FocusGained);
        let log_cb = cb_target.clone();
        p.fetch_root_movie(
            swf_url.to_string(),
            vec![],
            Box::new(move |metadata| {
                log_cb.emit(
                    "__log",
                    &[Json::String(format!("root movie loaded: {metadata:?}"))],
                );
            }),
        );
    }

    drop(_rt_guard);

    let log_target = cb_target.clone();
    let now = Instant::now();
    Box::into_raw(Box::new(AqmsPlayer {
        player,
        local_pool,
        _runtime: runtime,
        log_target,
        headless: false,
        interpolation: true,
        target_fps: 60.0,
        last_tick: now,
        last_render: now,
        last_trim: now,
        fps_window_start: now,
        fps_window_frames: 0,
        measured_fps: 0.0,
        max_dim,
        tick_count: 0,
        last_text_focus: 0,
    }))
}

#[unsafe(no_mangle)]
pub unsafe extern "C" fn aqms_player_destroy(player: *mut AqmsPlayer) {
    if !player.is_null() {
        unsafe {
            drop(Box::from_raw(player));
        }
    }
}

#[unsafe(no_mangle)]
pub unsafe extern "C" fn aqms_player_tick(player: *mut AqmsPlayer) {
    if player.is_null() {
        return;
    }
    let state = unsafe { &mut *player };
    let now = Instant::now();
    let elapsed_ms = now.duration_since(state.last_tick).as_secs_f64() * 1000.0;

    if state.headless {
        let min_interval_ms = 1000.0 / state.target_fps.max(1.0);
        if elapsed_ms < min_interval_ms * 0.92 {
            return;
        }
    }
    state.last_tick = now;
    state.tick_count = state.tick_count.saturating_add(1);
    let trace_this_tick = state.tick_count <= 3;

    if trace_this_tick {
        state.log_target.emit("__log", &[Json::String(format!("tick #{} start", state.tick_count))]);
    }

    {
        let _rt_guard = state._runtime.enter();
        state.local_pool.run_until_stalled();
    }

    if let Ok(mut p) = state.player.lock() {
        let _rt_guard = state._runtime.enter();
        p.tick(FloatDuration::from_millis(elapsed_ms.min(100.0)));

        if !state.headless {
            let render_elapsed_ms = now.duration_since(state.last_render).as_secs_f64() * 1000.0;
            let render_min_ms = (1000.0 / state.target_fps.max(1.0)) * 0.85;
            let want_interp = state.interpolation && ruffle_core::frame_interpolation::enabled();
            let should_draw = p.needs_render()
                || state.tick_count <= 3
                || (want_interp && render_elapsed_ms >= render_min_ms);

            if should_draw {
                state.last_render = now;
                let t0 = Instant::now();
                p.render();
                let render_ms = t0.elapsed().as_millis();
                state.fps_window_frames = state.fps_window_frames.saturating_add(1);
                let win_secs = now.duration_since(state.fps_window_start).as_secs_f64();
                if win_secs >= 1.0 {
                    state.measured_fps = f64::from(state.fps_window_frames) / win_secs;
                    state.fps_window_frames = 0;
                    state.fps_window_start = now;
                }
                if trace_this_tick || render_ms > 100 {
                    state.log_target.emit(
                        "__log",
                        &[Json::String(format!("tick #{} render={}ms", state.tick_count, render_ms))],
                    );
                }
            }
            if state.tick_count.is_multiple_of(15) {
                sync_text_focus(&mut state.last_text_focus, &state.log_target, &mut p);
            }
        }

        let trim_interval = if state.headless {
            Duration::from_secs(90)
        } else {
            Duration::from_secs(240)
        };
        if now.duration_since(state.last_trim) >= trim_interval {
            state.last_trim = now;
            trim_player_memory(&mut p, state.headless);
        }
    }
}

#[unsafe(no_mangle)]
pub unsafe extern "C" fn aqms_player_resize(
    player: *mut AqmsPlayer,
    width: u32,
    height: u32,
    scale_factor: f64,
) {
    if player.is_null() {
        return;
    }
    let state = unsafe { &mut *player };
    let safe_w = width.clamp(1, state.max_dim);
    let safe_h = height.clamp(1, state.max_dim);
    let dpr = if scale_factor.is_finite() && scale_factor > 0.0 {
        scale_factor
    } else {
        2.0
    };
    if let Ok(mut p) = state.player.lock() {
        p.set_viewport_dimensions(ruffle_render::backend::ViewportDimensions {
            width: safe_w,
            height: safe_h,
            scale_factor: dpr,
        });
    }
}

#[unsafe(no_mangle)]
pub unsafe extern "C" fn aqms_player_pointer_event(
    player: *mut AqmsPlayer,
    kind: i32,
    x: f64,
    y: f64,
) {
    if player.is_null() {
        return;
    }
    let state = unsafe { &mut *player };
    if let Ok(mut p) = state.player.lock() {
        let _rt_guard = state._runtime.enter();
        p.set_mouse_in_stage(true);
        match kind {
            0 => {
                p.handle_event(PlayerEvent::MouseMove { x, y });
            }
            1 => {

                p.handle_event(PlayerEvent::MouseMove { x, y });
                p.handle_event(PlayerEvent::MouseDown {
                    x,
                    y,
                    button: MouseButton::Left,
                    index: None,
                });
            }
            2 => {
                p.handle_event(PlayerEvent::MouseMove { x, y });
                p.handle_event(PlayerEvent::MouseUp {
                    x,
                    y,
                    button: MouseButton::Left,
                });
            }
            _ => return,
        }
        if kind == 1 || kind == 2 {
            sync_text_focus(&mut state.last_text_focus, &state.log_target, &mut p);
        }

    }
}

#[unsafe(no_mangle)]
pub unsafe extern "C" fn aqms_player_wheel_event(player: *mut AqmsPlayer, delta_lines: f64) {
    if player.is_null() || !delta_lines.is_finite() || delta_lines == 0.0 {
        return;
    }
    let state = unsafe { &mut *player };
    if let Ok(mut p) = state.player.lock() {
        let _rt_guard = state._runtime.enter();
        p.handle_event(PlayerEvent::MouseWheel {
            delta: MouseWheelDelta::Lines(delta_lines),
        });
    }
}

#[unsafe(no_mangle)]
pub unsafe extern "C" fn aqms_player_tick_count(player: *mut AqmsPlayer) -> u64 {
    if player.is_null() {
        return 0;
    }
    let state = unsafe { &*player };
    state.tick_count
}

#[unsafe(no_mangle)]
pub unsafe extern "C" fn aqms_player_text_input(player: *mut AqmsPlayer, utf8: *const c_char) {
    if player.is_null() {
        return;
    }
    let Some(text) = cstr_to_string(utf8) else {
        return;
    };
    let state = unsafe { &mut *player };
    use ruffle_core::events::KeyLocation;
    if let Ok(mut p) = state.player.lock() {
        let _rt_guard = state._runtime.enter();
        for ch in text.chars() {
            let key = KeyDescriptor {
                physical_key: ascii_to_physical_key(ch),
                logical_key: LogicalKey::Character(ch),
                key_location: KeyLocation::Standard,
            };
            p.handle_event(PlayerEvent::KeyDown { key });
            p.handle_event(PlayerEvent::TextInput { codepoint: ch });
            p.handle_event(PlayerEvent::KeyUp { key });
        }
        if !state.headless && p.needs_render() {
            p.render();
        }
    }
}

#[unsafe(no_mangle)]
pub unsafe extern "C" fn aqms_player_key_event(
    player: *mut AqmsPlayer,
    is_down: bool,
    ascii_code: u32,
) {
    if player.is_null() {
        return;
    }
    let state = unsafe { &mut *player };
    use ruffle_core::events::{KeyLocation, PhysicalKey};

    if ascii_code == 0x1001 {
        if is_down && let Ok(mut p) = state.player.lock() {
            let _rt_guard = state._runtime.enter();
            p.handle_event(PlayerEvent::TextControl {
                code: TextControlCode::SelectAll,
            });
            if !state.headless && p.needs_render() {
                p.render();
            }
        }
        return;
    }

    let (key, text_ctrl, printable): (KeyDescriptor, Option<TextControlCode>, Option<char>) =
        match ascii_code {
            8 => (
                KeyDescriptor {
                    physical_key: PhysicalKey::Backspace,
                    logical_key: LogicalKey::Named(NamedKey::Backspace),
                    key_location: KeyLocation::Standard,
                },
                Some(TextControlCode::Backspace),
                None,
            ),
            9 => (
                KeyDescriptor {
                    physical_key: PhysicalKey::Tab,
                    logical_key: LogicalKey::Named(NamedKey::Tab),
                    key_location: KeyLocation::Standard,
                },
                None,
                None,
            ),
            13 => (
                KeyDescriptor {
                    physical_key: PhysicalKey::Enter,
                    logical_key: LogicalKey::Named(NamedKey::Enter),
                    key_location: KeyLocation::Standard,
                },
                None,
                None,
            ),
            27 => (
                KeyDescriptor {
                    physical_key: PhysicalKey::Escape,
                    logical_key: LogicalKey::Named(NamedKey::Escape),
                    key_location: KeyLocation::Standard,
                },
                None,
                None,
            ),
            0x1025 => (
                KeyDescriptor {
                    physical_key: PhysicalKey::ArrowLeft,
                    logical_key: LogicalKey::Named(NamedKey::ArrowLeft),
                    key_location: KeyLocation::Standard,
                },
                Some(TextControlCode::MoveLeft),
                None,
            ),
            0x1026 => (
                KeyDescriptor {
                    physical_key: PhysicalKey::ArrowUp,
                    logical_key: LogicalKey::Named(NamedKey::ArrowUp),
                    key_location: KeyLocation::Standard,
                },
                None,
                None,
            ),
            0x1027 => (
                KeyDescriptor {
                    physical_key: PhysicalKey::ArrowRight,
                    logical_key: LogicalKey::Named(NamedKey::ArrowRight),
                    key_location: KeyLocation::Standard,
                },
                Some(TextControlCode::MoveRight),
                None,
            ),
            0x1028 => (
                KeyDescriptor {
                    physical_key: PhysicalKey::ArrowDown,
                    logical_key: LogicalKey::Named(NamedKey::ArrowDown),
                    key_location: KeyLocation::Standard,
                },
                None,
                None,
            ),
            127 => (
                KeyDescriptor {
                    physical_key: PhysicalKey::Delete,
                    logical_key: LogicalKey::Named(NamedKey::Delete),
                    key_location: KeyLocation::Standard,
                },
                Some(TextControlCode::Delete),
                None,
            ),
            32..=126 => {
                let ch = char::from_u32(ascii_code).unwrap_or(' ');
                (
                    KeyDescriptor {
                        physical_key: ascii_to_physical_key(ch),
                        logical_key: LogicalKey::Character(ch),
                        key_location: KeyLocation::Standard,
                    },
                    None,
                    Some(ch),
                )
            }
            _ => return,
        };
    if let Ok(mut p) = state.player.lock() {
        let _rt_guard = state._runtime.enter();
        if is_down {
            p.handle_event(PlayerEvent::KeyDown { key });
            if let Some(ctrl) = text_ctrl {
                p.handle_event(PlayerEvent::TextControl { code: ctrl });
            }
            if let Some(ch) = printable {
                p.handle_event(PlayerEvent::TextInput { codepoint: ch });
            }
        } else {
            p.handle_event(PlayerEvent::KeyUp { key });
        }
        if !state.headless && p.needs_render() {
            p.render();
        }
        if matches!(ascii_code, 9 | 13 | 27) {
            sync_text_focus(&mut state.last_text_focus, &state.log_target, &mut p);
        }
    }
}

#[unsafe(no_mangle)]
pub unsafe extern "C" fn aqms_player_is_text_input_focused(player: *mut AqmsPlayer) -> i32 {
    if player.is_null() {
        return 0;
    }
    let state = unsafe { &mut *player };
    if let Ok(mut p) = state.player.lock() {
        let focus = query_text_focus(&mut p);
        state.last_text_focus = focus;
        focus
    } else {
        0
    }
}

#[unsafe(no_mangle)]
pub unsafe extern "C" fn aqms_player_clear_text_focus(player: *mut AqmsPlayer) {
    if player.is_null() {
        return;
    }
    let state = unsafe { &mut *player };
    if let Ok(mut p) = state.player.lock() {
        let _rt_guard = state._runtime.enter();
        p.mutate_with_update_context(|ctx| {
            let ft = ctx.focus_tracker;
            ft.reset_focus(ctx);
        });
        state.last_text_focus = 0;
    }
}

#[unsafe(no_mangle)]
pub unsafe extern "C" fn aqms_player_call_external(
    player: *mut AqmsPlayer,
    name: *const c_char,
    args_json: *const c_char,
) -> *mut c_char {
    if player.is_null() {
        return std::ptr::null_mut();
    }
    let Some(name_str) = cstr_to_string(name) else {
        return std::ptr::null_mut();
    };
    let parsed_args: Vec<ExternalValue> = cstr_to_string(args_json)
        .and_then(|s| serde_json::from_str::<Vec<Json>>(&s).ok())
        .map(|arr| arr.iter().map(json_to_external).collect())
        .unwrap_or_default();

    let state = unsafe { &mut *player };
    let result_json = if let Ok(mut p) = state.player.lock() {
        let _rt_guard = state._runtime.enter();
        let res = p.call_internal_interface(&name_str, parsed_args);
        external_to_json(&res)
    } else {
        Json::Null
    };

    CString::new(result_json.to_string())
        .map(|s| s.into_raw())
        .unwrap_or(std::ptr::null_mut())
}

#[unsafe(no_mangle)]
pub unsafe extern "C" fn aqms_player_set_headless(player: *mut AqmsPlayer, enabled: bool) {
    if player.is_null() {
        return;
    }
    let state = unsafe { &mut *player };
    state.headless = enabled;
    if enabled {
        state.target_fps = 2.0;
        if let Ok(mut p) = state.player.lock() {
            let _rt_guard = state._runtime.enter();
            trim_player_memory(&mut p, true);
        }
        state.last_trim = Instant::now();
    } else if state.target_fps < 10.0 {
        state.target_fps = 30.0;
    }
}

#[unsafe(no_mangle)]
pub unsafe extern "C" fn aqms_player_trim_memory(player: *mut AqmsPlayer, thorough: bool) {
    if player.is_null() {
        return;
    }
    let state = unsafe { &mut *player };
    if let Ok(mut p) = state.player.lock() {
        let _rt_guard = state._runtime.enter();
        trim_player_memory(&mut p, thorough);
        state.last_trim = Instant::now();
    }
}

#[unsafe(no_mangle)]
pub unsafe extern "C" fn aqms_player_set_fps(player: *mut AqmsPlayer, fps: f64) {
    if player.is_null() {
        return;
    }
    let state = unsafe { &mut *player };
    if fps.is_finite() {
        state.target_fps = fps.clamp(1.0, 120.0);
    }
}

#[unsafe(no_mangle)]
pub unsafe extern "C" fn aqms_player_set_interpolation(player: *mut AqmsPlayer, enabled: bool) {
    if player.is_null() {
        return;
    }
    let state = unsafe { &mut *player };
    state.interpolation = enabled;
    ruffle_core::frame_interpolation::set_enabled(enabled);
}

#[unsafe(no_mangle)]
pub unsafe extern "C" fn aqms_player_measured_fps(player: *mut AqmsPlayer) -> f64 {
    if player.is_null() {
        return 0.0;
    }
    let state = unsafe { &*player };
    state.measured_fps
}

#[unsafe(no_mangle)]
pub unsafe extern "C" fn aqms_player_set_quality(player: *mut AqmsPlayer, quality: i32) {
    if player.is_null() {
        return;
    }
    let state = unsafe { &mut *player };
    let q = match quality {
        0 => StageQuality::Low,
        1 => StageQuality::Medium,
        _ => StageQuality::High,
    };
    if let Ok(mut p) = state.player.lock() {
        p.set_quality(q);
    }
}

#[unsafe(no_mangle)]
pub unsafe extern "C" fn aqms_player_memory_report(player: *mut AqmsPlayer) -> *mut c_char {
    if player.is_null() {
        return std::ptr::null_mut();
    }
    let state = unsafe { &mut *player };
    let text = if let Ok(mut p) = state.player.lock() {
        let core_rep = p.aqw_memory_report();
        let gpu_rep = ruffle_render_wgpu::render_thread::with_wgpu_backend(
            p.renderer_mut(),
            |r: &mut WgpuRenderBackend<SwapChainTarget>| r.aqw_memory_report(),
        )
        .unwrap_or_default();
        format!(
            "fps={:.1} abyssal={} | {core_rep} | {gpu_rep}",
            state.target_fps, state.headless
        )
    } else {
        format!("fps={:.1} abyssal={}", state.target_fps, state.headless)
    };
    CString::new(text)
        .map(|s| s.into_raw())
        .unwrap_or(std::ptr::null_mut())
}

#[unsafe(no_mangle)]
pub unsafe extern "C" fn aqms_string_free(ptr: *mut c_char) {
    if !ptr.is_null() {
        unsafe {
            drop(CString::from_raw(ptr));
        }
    }
}
