import Foundation
import QuartzCore
import UIKit
import AVFoundation
import Darwin

extension Notification.Name {
    static let aqmsShakeDetected = Notification.Name("aqms.shakeDetected")
}

extension UIWindow {
    open override func motionEnded(_ motion: UIEvent.EventSubtype, with event: UIEvent?) {
        if motion == .motionShake {
            NotificationCenter.default.post(name: .aqmsShakeDetected, object: nil)
        }
        super.motionEnded(motion, with: event)
    }
}

enum SkillRotationPreset: String, CaseIterable, Identifiable {
    case balanced = "Default (2-3-4-5)"
    case legionRevenant = "Legion Revenant (4-3-2-5)"
    case voidHighLord = "Void HighLord (4-3-2-5-2)"
    case chaosAvenger = "Chaos Avenger (4-2-3-5)"
    case archPaladin = "ArchPaladin (4-2-3-5)"
    case lordOfOrder = "Lord of Order (2-3-4-5)"
    case dragonOfTime = "Dragon of Time (4-3-2-5-3)"
    case custom = "Custom"

    var id: String { rawValue }

    var indices: [Int] {
        switch self {
        case .balanced: return [1, 2, 3, 4]
        case .legionRevenant: return [3, 2, 1, 4]
        case .voidHighLord: return [3, 2, 1, 4, 1]
        case .chaosAvenger: return [3, 1, 2, 4]
        case .archPaladin: return [3, 1, 2, 4]
        case .lordOfOrder: return [1, 2, 3, 4]
        case .dragonOfTime: return [3, 2, 1, 4, 2]
        case .custom: return [1, 2, 3, 4]
        }
    }
}

final class PlayerBridge: ObservableObject {
    @Published var isRunning = false
    @Published var isLoaded = false
    @Published var isLoggedIn = false
    @Published var isHeadless = false
    @Published var isAutoAttacking = false
    @Published var isKeyboardVisible = false
    @Published var touchScrollEnabled = true
    @Published var showAuraHud = true
    @Published var autoReconnectEnabled = true
    @Published var streamerModeEnabled = false
    @Published var interpolationEnabled = true
    @Published var targetFps: Double = 60.0
    @Published var measuredFps: Int = 0
    @Published var quality: Int32 = 2
    @Published var ramMB: Double = 0.0
    @Published var thermalLabel: String = "Nominal"
    @Published var batteryPercent: Int = 100
    @Published var logs: [String] = []
    @Published var lastStatus: String = "Initializing..."

    @Published var autoTargetMonster: String = "*"
    @Published var skillPreset: SkillRotationPreset = .balanced
    @Published var customSkillOrder: String = "2,3,4,5"
    @Published var autoRestHpPercent: Int = 0
    @Published var autoDropsEnabled: Bool = false
    @Published var dropWhitelist: [String] = ["Bone Dust", "Undead Essence", "Dark Crystal Shard", "Diamond of Nulgath"]

    @Published var playerName: String = ""
    @Published var mapName: String = ""
    @Published var playerCell: String = ""
    @Published var playerHP: Int = 0
    @Published var playerMaxHP: Int = 0
    @Published var playerMP: Int = 0
    @Published var playerMaxMP: Int = 0
    @Published var playerAuras: [AuraBadge] = []
    @Published var targetAuras: [AuraBadge] = []
    @Published var afkStartTime: Date?

    @Published var savedUsername: String {
        didSet { UserDefaults.standard.set(savedUsername, forKey: "aqms.username") }
    }
    @Published var savedPassword: String {
        didSet {
            secretLock.withLock { cachedPrimarySecret = savedPassword }
            if KeychainHelper.save(password: savedPassword, account: "primary") {
                UserDefaults.standard.removeObject(forKey: "aqms.password")
            } else if !savedPassword.isEmpty {
                appendLog("[Security] Failed to persist password to secure storage")
            }
        }
    }
    @Published var savedServer: String {
        didSet { UserDefaults.standard.set(savedServer, forKey: "aqms.server") }
    }
    @Published var isLoggingIn = false

    @Published var noFxEnabled = true
    @Published var lagKillerEnabled = false
    @Published var hidePlayersEnabled = false
    @Published var skipCutscenesEnabled = false
    @Published var infiniteRangeEnabled = false
    @Published var mobileControlsEnabled: Bool {
        didSet { UserDefaults.standard.set(mobileControlsEnabled, forKey: "aqms.mobileControls") }
    }
    @Published var mobileUISize: Double {
        didSet { UserDefaults.standard.set(mobileUISize, forKey: "aqms.mobileUISize") }
    }

    private(set) lazy var bot = SkuaBotAPI(bridge: self)
    private(set) lazy var scriptEngine = ScriptEngine(bridge: self)
    private(set) lazy var skadiManager = SkadiManager()
    private(set) lazy var gbotManager = GbotManager(bridge: self)
    private(set) lazy var loadoutManager = LoadoutManager(bridge: self)
    private(set) lazy var questPinManager = QuestPinManager(bridge: self)

    private weak var metalView: MetalContainerView?
    private var didRequestLoadClient = false
    private var didAssertStageAlign = false
    private var didSyncMobileControls = false
    private var player: OpaquePointer?
    private var displayLink: CADisplayLink?
    private var telemetryTimer: Timer?
    private var optionsTimer: Timer?
    private var autoAttackTimer: Timer?
    private var loginPollTimer: Timer?
    private var savedBrightness: CGFloat?
    private var preHeadlessFps: Double = 60.0
    private var lastAutoTrimDate: Date = .distantPast
    private var memoryWarningObserver: NSObjectProtocol?
    private var lifecycleObservers: [NSObjectProtocol] = []
    private var volumeObservation: NSKeyValueObservation?
    private static let savedBrightnessKey = "aqms.afkSavedBrightness"
    private let secretLock = NSLock()
    private var cachedPrimarySecret: String = ""

    var activeDrops: [Int: String] = [:]
    var scriptDropWhitelist: Set<String> = []
    var bankLoadedFromPacket: Bool = false

    private var manualLogoutRequested = false
    private var wasLoggedIn = false
    private var lastGoodMap: String = ""
    private var lastGoodCell: String = "Enter"
    private var lastGoodPad: String = "Spawn"
    private var pendingRejoinMap: String?
    private var reconnectTimestamps: [Date] = []
    private var lastObservedTickCount: UInt64 = 0
    private var stalledTickCycles: Int = 0

    var displayPlayerName: String {
        if streamerModeEnabled { return "Adventurer" }
        return playerName.isEmpty ? "Player" : playerName
    }

    init() {
        self.savedUsername = UserDefaults.standard.string(forKey: "aqms.username") ?? ""
        let initialPassword: String
        if let kcPass = KeychainHelper.load(account: "primary"), !kcPass.isEmpty {
            initialPassword = kcPass
            UserDefaults.standard.removeObject(forKey: "aqms.password")
        } else {
            let legacy = UserDefaults.standard.string(forKey: "aqms.password") ?? ""
            initialPassword = legacy
            if !legacy.isEmpty {
                if KeychainHelper.save(password: legacy, account: "primary") {
                    UserDefaults.standard.removeObject(forKey: "aqms.password")
                }
            }
        }
        self.savedPassword = initialPassword
        self.cachedPrimarySecret = initialPassword
        self.savedServer = UserDefaults.standard.string(forKey: "aqms.server") ?? "Yorumi"
        if UserDefaults.standard.object(forKey: "aqms.mobileControls") != nil {
            self.mobileControlsEnabled = UserDefaults.standard.bool(forKey: "aqms.mobileControls")
        } else {
            self.mobileControlsEnabled = !ProcessInfo.processInfo.isiOSAppOnMac
        }
        self.mobileUISize = UserDefaults.standard.double(forKey: "aqms.mobileUISize")
        self.memoryWarningObserver = NotificationCenter.default.addObserver(
            forName: UIApplication.didReceiveMemoryWarningNotification,
            object: nil,
            queue: .main
        ) { [weak self] _ in
            guard let self else { return }
            self.trimMemory(thorough: true)
            self.appendLog("[Mem] iOS Memory Warning -> trimmed VRAM/SWFs")
        }

        if UserDefaults.standard.object(forKey: Self.savedBrightnessKey) != nil {
            let recovered = CGFloat(UserDefaults.standard.double(forKey: Self.savedBrightnessKey))
            UserDefaults.standard.removeObject(forKey: Self.savedBrightnessKey)
            if recovered > 0.05 && recovered <= 1.0 {
                DispatchQueue.main.async {
                    UIScreen.main.brightness = recovered
                }
            }
        }

        let exitTriggers: [(Notification.Name, String)] = [
            (UIApplication.willResignActiveNotification, "Power button / App inactive"),
            (UIApplication.protectedDataWillBecomeUnavailableNotification, "Device locked"),
            (UIApplication.didEnterBackgroundNotification, "App backgrounded"),
            (UIApplication.willTerminateNotification, "App terminating"),
            (.aqmsShakeDetected, "Device shake")
        ]
        for (name, reason) in exitTriggers {
            let obs = NotificationCenter.default.addObserver(forName: name, object: nil, queue: .main) { [weak self] _ in
                guard let self, self.isHeadless else { return }
                self.emergencyExitHeadless(reason: reason)
            }
            lifecycleObservers.append(obs)
        }
        let kbHideObs = NotificationCenter.default.addObserver(
            forName: UIResponder.keyboardWillHideNotification,
            object: nil,
            queue: .main
        ) { [weak self] _ in
            guard let self, !ProcessInfo.processInfo.isiOSAppOnMac else { return }
            if self.metalView?.allowSoftwareKeyboard == true {
                self.metalView?.allowSoftwareKeyboard = false
                self.isKeyboardVisible = false
                if let p = self.player {
                    aqms_player_clear_text_focus(p)
                }
            }
        }
        lifecycleObservers.append(kbHideObs)

        DispatchQueue.main.async { [weak self] in
            _ = self?.gbotManager
            _ = self?.scriptEngine
        }
    }

    deinit {
        if let obs = memoryWarningObserver {
            NotificationCenter.default.removeObserver(obs)
        }
        for obs in lifecycleObservers {
            NotificationCenter.default.removeObserver(obs)
        }
        lifecycleObservers.removeAll()
        stopVolumeEscapeObserver()
        stop()
    }

    func attachMetalView(_ view: MetalContainerView) {
        self.metalView = view
    }

    func syncTextInputFocus(focused: Bool, isPassword: Bool) {
        guard let view = metalView else { return }
        if ProcessInfo.processInfo.isiOSAppOnMac {
            isKeyboardVisible = false
            if focused && !view.isFirstResponder {
                _ = view.becomeFirstResponder()
            }
            return
        }
        if focused {
            let secureChanged = view.updateSecureTextEntry(isPassword)
            view.allowSoftwareKeyboard = true
            if !view.isFirstResponder {
                isKeyboardVisible = view.becomeFirstResponder()
            } else if secureChanged {
                view.reloadInputViews()
            }
        } else {
            view.allowSoftwareKeyboard = false
            if view.isFirstResponder {
                view.resignFirstResponder()
            }
            isKeyboardVisible = false
        }
    }

    func restoreMacFirstResponder() {
        guard ProcessInfo.processInfo.isiOSAppOnMac, let view = metalView else { return }
        if !view.isFirstResponder {
            _ = view.becomeFirstResponder()
        }
    }

    func refreshTextFocus() {
        guard let p = player else { return }
        let state = aqms_player_is_text_input_focused(p)
        syncTextInputFocus(focused: state != 0, isPassword: state == 2)
    }

    func clearTextFocusAndDismissKeyboard() {
        if let p = player {
            aqms_player_clear_text_focus(p)
        }
        dismissKeyboard()
    }

    func dismissKeyboard() {
        metalView?.allowSoftwareKeyboard = false
        metalView?.resignFirstResponder()
        isKeyboardVisible = false
    }

    func start(layer: CAMetalLayer, width: UInt32, height: UInt32, scale: Double) {
        guard player == nil else { return }

        guard let swfUrl = Bundle.main.url(forResource: "skua", withExtension: "swf") else {
            appendLog("[Error] Missing skua.swf in app bundle")
            return
        }

        let fm = FileManager.default
        let appSupport = fm.urls(for: .applicationSupportDirectory, in: .userDomainMask).first!
        let caches = fm.urls(for: .cachesDirectory, in: .userDomainMask).first!
        let saveDir = appSupport.appendingPathComponent("AQMS/saves", isDirectory: true)
        let cacheDir = caches.appendingPathComponent("AQMS/cache", isDirectory: true)
        try? fm.createDirectory(at: saveDir, withIntermediateDirectories: true)
        try? fm.createDirectory(at: cacheDir, withIntermediateDirectories: true)

        let layerPtr = Unmanaged.passUnretained(layer).toOpaque()
        let selfPtr = Unmanaged.passUnretained(self).toOpaque()

        let cb: AqmsEventCallback = { userData, eventNamePtr, argsJsonPtr in
            guard let userData, let eventNamePtr else { return }
            let bridge = Unmanaged<PlayerBridge>.fromOpaque(userData).takeUnretainedValue()
            let eventName = String(cString: eventNamePtr)
            let argsJson = argsJsonPtr.map { String(cString: $0) } ?? "[]"
            bridge.handleExternalEvent(event: eventName, argsJson: argsJson)
        }

        let created = swfUrl.path.withCString { swfC in
            saveDir.path.withCString { saveC in
                cacheDir.path.withCString { cacheC in
                    aqms_player_create(
                        layerPtr,
                        width,
                        height,
                        scale,
                        swfC,
                        saveC,
                        cacheC,
                        cb,
                        selfPtr
                    )
                }
            }
        }

        guard let created else {
            appendLog("[Error] Failed to create Ruffle/Metal player")
            return
        }

        player = created
        isRunning = true
        aqms_player_set_fps(created, targetFps)
        aqms_player_set_interpolation(created, interpolationEnabled)
        aqms_player_set_quality(created, quality)
        appendLog("[Boot] Player started (\(width)x\(height) @\(String(format: "%.1f", scale))x, Flash-AA + 60 FPS Interp)")

        DispatchQueue.main.asyncAfter(deadline: .now() + 0.1) { [weak self] in
            self?.restartDisplayLink()
        }

        UIDevice.current.isBatteryMonitoringEnabled = true
        updateTelemetry()
        telemetryTimer = Timer.scheduledTimer(withTimeInterval: 2.0, repeats: true) { [weak self] _ in
            self?.updateTelemetry()
        }
        optionsTimer = Timer.scheduledTimer(withTimeInterval: 0.6, repeats: true) { [weak self] _ in
            guard let self, self.isLoaded, self.isLoggedIn else { return }
            if self.skipCutscenesEnabled && self.bot.hasActiveCutscene {
                self.bot.skipCutscenes()
            }
        }
    }

    private func restartDisplayLink() {
        displayLink?.invalidate()
        displayLink = nil
        guard player != nil else { return }
        let link = CADisplayLink(target: self, selector: #selector(onTick))
        let fps = Float(max(1.0, min(120.0, targetFps)))
        if isHeadless {
            link.preferredFrameRateRange = CAFrameRateRange(minimum: 1, maximum: 5, preferred: 2)
        } else {
            link.preferredFrameRateRange = CAFrameRateRange(minimum: min(30, fps), maximum: fps, preferred: fps)
        }
        link.add(to: .main, forMode: .common)
        displayLink = link
    }

    func stop() {
        scriptEngine.stop()
        gbotManager.stop()
        skadiManager.disconnectAll()
        displayLink?.invalidate()
        displayLink = nil
        telemetryTimer?.invalidate()
        telemetryTimer = nil
        optionsTimer?.invalidate()
        optionsTimer = nil
        autoAttackTimer?.invalidate()
        autoAttackTimer = nil
        loginPollTimer?.invalidate()
        loginPollTimer = nil
        if isHeadless {
            setHeadless(false)
        }
        if let p = player {
            aqms_player_destroy(p)
            player = nil
        }
        isRunning = false
    }

    @objc private func onTick() {
        guard let p = player else { return }
        aqms_player_tick(p)
    }

    func resize(width: UInt32, height: UInt32, scale: Double) {
        guard let p = player else { return }
        aqms_player_resize(p, width, height, scale)
    }

    func sendPointer(kind: Int32, x: Double, y: Double) {
        guard let p = player, !isHeadless else { return }
        aqms_player_pointer_event(p, kind, x, y)
    }

    func sendWheel(lines: Double) {
        guard let p = player, !isHeadless else { return }
        aqms_player_wheel_event(p, lines)
    }

    func sendText(_ text: String) {
        guard let p = player, !text.isEmpty else { return }
        text.withCString { aqms_player_text_input(p, $0) }
    }

    func sendKey(isDown: Bool, ascii: UInt32) {
        if isHeadless && isDown && (ascii == 27 || ascii == 32) {
            emergencyExitHeadless(reason: "Keyboard escape")
            return
        }
        guard let p = player else { return }
        aqms_player_key_event(p, isDown, ascii)
    }

    @discardableResult
    func callExternal(name: String, argsJson: String = "[]") -> String {
        guard let p = player else { return "null" }
        let resPtr = name.withCString { nameC in
            argsJson.withCString { argsC in
                aqms_player_call_external(p, nameC, argsC)
            }
        }
        guard let resPtr else { return "null" }
        let str = String(cString: resPtr)
        aqms_string_free(resPtr)
        return str
    }

    func loginAndConnect() {
        let user = savedUsername.trimmingCharacters(in: .whitespacesAndNewlines)
        let pass = savedPassword
        let server = savedServer.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !user.isEmpty, !pass.isEmpty else {
            appendLog("[Login] Enter Username and Password first")
            return
        }
        guard isLoaded else {
            appendLog("[Login] Waiting for game client to finish loading...")
            return
        }
        manualLogoutRequested = false
        isLoggingIn = true
        appendLog("[Login] Signing in \(streamerModeEnabled ? "***" : user) -> \(server)...")
        bot.login(username: user, password: pass)

        loginPollTimer?.invalidate()
        var attempts = 0
        loginPollTimer = Timer.scheduledTimer(withTimeInterval: 0.75, repeats: true) { [weak self] timer in
            guard let self else { timer.invalidate(); return }
            attempts += 1
            if self.bot.isLoggedIn {
                self.isLoggingIn = false
                self.appendLog("[Login] Connected to game!")
                timer.invalidate()
                self.loginPollTimer = nil
                return
            }
            let servers = self.bot.getServers()
            if !servers.isEmpty {
                self.bot.loadPolicyFiles()
                if let target = servers.first(where: { $0.name.localizedCaseInsensitiveContains(server) && $0.online })
                    ?? servers.first(where: { $0.online }) {
                    self.appendLog("[Login] Joining server \(target.name)...")
                    if !self.bot.clickServer(target.name) {
                        _ = self.bot.connectToServer(target)
                    }
                }
                self.isLoggingIn = false
                timer.invalidate()
                self.loginPollTimer = nil
                return
            }
            if attempts >= 20 {
                self.isLoggingIn = false
                self.appendLog("[Login] Timed out waiting for server list")
                timer.invalidate()
                self.loginPollTimer = nil
            }
        }
    }

    func setFps(_ fps: Double) {
        targetFps = fps
        guard let p = player else { return }
        aqms_player_set_fps(p, fps)
        restartDisplayLink()
    }

    func setInterpolation(_ enabled: Bool) {
        interpolationEnabled = enabled
        guard let p = player else { return }
        aqms_player_set_interpolation(p, enabled)
    }

    func setQuality(_ q: Int32) {
        quality = q
        guard let p = player else { return }
        aqms_player_set_quality(p, q)
    }

    func trimMemory(thorough: Bool = true) {
        guard let p = player else { return }
        let before = ramMB
        aqms_player_trim_memory(p, thorough)
        lastAutoTrimDate = Date()
        updateTelemetry()
        appendLog(String(format: "[Mem] Trim(%@): %.0f -> %.0f MB", thorough ? "full" : "light", before, ramMB))
    }

    func memoryReport() -> String {
        guard let p = player, let ptr = aqms_player_memory_report(p) else {
            return "Player not running"
        }
        let s = String(cString: ptr)
        aqms_string_free(ptr)
        return s
    }

    func activeSkillIndices() -> [Int] {
        if skillPreset == .custom {
            let parsed = customSkillOrder
                .split(separator: ",")
                .compactMap { Int($0.trimmingCharacters(in: .whitespaces)) }
                .filter { (1...6).contains($0) }
                .map { $0 - 1 }
            return parsed.isEmpty ? [1, 2, 3, 4] : parsed
        }
        return skillPreset.indices
    }

    func addDropToWhitelist(_ name: String) {
        let trimmed = name.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !trimmed.isEmpty else { return }
        if !dropWhitelist.contains(where: { $0.caseInsensitiveCompare(trimmed) == .orderedSame }) {
            dropWhitelist.append(trimmed)
        }
    }

    func removeDropFromWhitelist(_ name: String) {
        dropWhitelist.removeAll { $0.caseInsensitiveCompare(name) == .orderedSame }
    }

    func sendRawPacket(_ packet: String) {
        let trimmed = packet.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !trimmed.isEmpty else { return }
        bot.sendPacket(trimmed)
        appendLog("[Packet] Sent: \(trimmed.prefix(80))")
    }

    func setNoFX(_ enabled: Bool) {
        noFxEnabled = enabled
        bot.setDisableFX(enabled)
        appendLog("[Opt] NoFXAll = \(enabled)")
    }

    func setLagKiller(_ enabled: Bool) {
        lagKillerEnabled = enabled
        bot.setKillLag(enabled)
        appendLog("[Opt] LagKiller = \(enabled)")
    }

    func setHidePlayers(_ enabled: Bool) {
        hidePlayersEnabled = enabled
        bot.setHidePlayers(enabled)
        appendLog("[Opt] HidePlayers = \(enabled)")
    }

    func setSkipCutscenes(_ enabled: Bool) {
        let changed = (skipCutscenesEnabled != enabled)
        skipCutscenesEnabled = enabled
        if enabled { bot.skipCutscenes() }
        if changed { appendLog("[Opt] SkipCutscenes = \(enabled)") }
    }

    func setInfiniteRange(_ enabled: Bool) {
        let changed = (infiniteRangeEnabled != enabled)
        infiniteRangeEnabled = enabled
        if enabled { bot.applyInfiniteRange() }
        if changed { appendLog("[Opt] InfiniteRange = \(enabled)") }
    }

    func setMobileControls(_ enabled: Bool) {
        let changed = (mobileControlsEnabled != enabled)
        mobileControlsEnabled = enabled
        bot.setMobileControls(enabled)
        if enabled && mobileUISize > 0 {
            bot.applyMobileUISize(mobileUISize)
        }
        if changed { appendLog("[Opt] MobileControls = \(enabled ? "on" : "off")") }
    }

    func cycleMobileUISize() {
        let next = bot.cycleMobileUISize()
        if next > 0 {
            mobileUISize = next
            appendLog("[Opt] Mobile UI Size = \(String(format: "%.2f", next))")
        }
    }

    func setAutoAttack(_ enabled: Bool) {
        isAutoAttacking = enabled
        autoAttackTimer?.invalidate()
        autoAttackTimer = nil
        if enabled {
            let target = autoTargetMonster.trimmingCharacters(in: .whitespacesAndNewlines)
            appendLog("[Bot] Auto-Hunt ON (\(target.isEmpty ? "*" : target) · \(skillPreset.rawValue))")
            autoAttackTimer = Timer.scheduledTimer(withTimeInterval: 0.4, repeats: true) { [weak self] _ in
                guard let self, self.isLoggedIn else { return }
                if self.autoRestHpPercent > 0 && self.playerMaxHP > 0 && !self.bot.inCombat {
                    let pct = (self.playerHP * 100) / self.playerMaxHP
                    if pct < self.autoRestHpPercent {
                        self.bot.rest()
                        return
                    }
                }
                let t = self.autoTargetMonster.trimmingCharacters(in: .whitespacesAndNewlines)
                let wanted = t.isEmpty ? "*" : t
                let monsters = self.bot.availableMonsters().filter { $0.alive }
                guard !monsters.isEmpty else { return }
                _ = self.bot.attack(name: wanted)
                self.bot.useSkillRotation(self.activeSkillIndices())
            }
        } else {
            appendLog("[Bot] Auto-Hunt OFF")
        }
    }

    private func startVolumeEscapeObserver() {
        stopVolumeEscapeObserver()
        let session = AVAudioSession.sharedInstance()
        try? session.setCategory(.ambient, options: [.mixWithOthers])
        try? session.setActive(true)
        volumeObservation = session.observe(\.outputVolume, options: [.old, .new]) { [weak self] _, change in
            guard let oldVal = change.oldValue, let newVal = change.newValue, oldVal != newVal else { return }
            DispatchQueue.main.async {
                guard let self, self.isHeadless else { return }
                self.emergencyExitHeadless(reason: "Volume button")
            }
        }
    }

    private func stopVolumeEscapeObserver() {
        volumeObservation?.invalidate()
        volumeObservation = nil
    }

    func emergencyExitHeadless(reason: String) {
        let performExit = { [weak self] in
            guard let self else { return }
            self.stopVolumeEscapeObserver()
            let wasHeadless = self.isHeadless
            self.isHeadless = false
            self.afkStartTime = nil
            UIApplication.shared.isIdleTimerDisabled = false

            if let old = self.savedBrightness {
                UIScreen.main.brightness = old
                self.savedBrightness = nil
            } else if UserDefaults.standard.object(forKey: Self.savedBrightnessKey) != nil {
                let recovered = CGFloat(UserDefaults.standard.double(forKey: Self.savedBrightnessKey))
                if recovered > 0.05 && recovered <= 1.0 {
                    UIScreen.main.brightness = recovered
                }
            }
            UserDefaults.standard.removeObject(forKey: Self.savedBrightnessKey)

            if wasHeadless {
                let restoreFps = self.preHeadlessFps >= 10.0 ? self.preHeadlessFps : (self.interpolationEnabled ? 60.0 : 30.0)
                self.targetFps = restoreFps
                self.restartDisplayLink()

                if let p = self.player {
                    aqms_player_set_fps(p, restoreFps)
                    aqms_player_set_headless(p, false)
                }
                self.appendLog("[AFK] Emergency wake (\(reason))")
            }
        }

        if Thread.isMainThread {
            performExit()
        } else {
            DispatchQueue.main.async(execute: performExit)
        }
    }

    func setHeadless(_ enabled: Bool) {
        if !enabled {
            emergencyExitHeadless(reason: "User unlock")
            return
        }
        if !isHeadless && targetFps >= 10.0 {
            preHeadlessFps = targetFps
        }
        isHeadless = true
        UIApplication.shared.isIdleTimerDisabled = true
        dismissKeyboard()
        afkStartTime = Date()
        let currentBrightness = UIScreen.main.brightness
        savedBrightness = currentBrightness
        UserDefaults.standard.set(Double(currentBrightness), forKey: Self.savedBrightnessKey)

        UIScreen.main.brightness = 0.05
        setFps(2.0)
        startVolumeEscapeObserver()
        if let p = player {
            aqms_player_set_headless(p, true)
        }
        appendLog("[AFK] Headless = true (Power/Volume/Shake/Triple-Tap/Hold to wake)")
    }

    private func handleExternalEvent(event: String, argsJson: String) {
        DispatchQueue.main.async { [weak self] in
            guard let self else { return }
            if event == "__textFocusChanged" {
                if let data = argsJson.data(using: .utf8),
                   let arr = try? JSONSerialization.jsonObject(with: data) as? [Any],
                   let focused = arr.first as? Bool {
                    let isPassword = (arr.count > 1 ? (arr[1] as? Bool) : false) ?? false
                    self.syncTextInputFocus(focused: focused, isPassword: isPassword)
                }
                return
            }
            if event == "requestLoadGame" && !self.didRequestLoadClient {
                self.didRequestLoadClient = true
                self.appendLog("[Boot] requestLoadGame -> loadClient()")
                _ = self.callExternal(name: "loadClient", argsJson: "[]")
                return
            }
            if event == "loaded" {
                self.isLoaded = true
                self.didAssertStageAlign = false
                self.didSyncMobileControls = false
                _ = self.callExternal(name: "setGameObject", argsJson: "[\"stage.scaleMode\",\"showAll\"]")
                _ = self.callExternal(name: "setGameObject", argsJson: "[\"stage.align\",\"\"]")
                self.bot.setDisableDeathAd(true)
                if self.skipCutscenesEnabled { self.bot.skipCutscenes() }
                self.bot.setDisableFX(self.noFxEnabled)
                self.bot.setKillLag(self.lagKillerEnabled)
                self.bot.setHidePlayers(self.hidePlayersEnabled)
                if self.infiniteRangeEnabled { self.bot.applyInfiniteRange() }
                self.bot.setMobileControls(self.mobileControlsEnabled)
                if self.mobileControlsEnabled && self.mobileUISize > 0 {
                    self.bot.applyMobileUISize(self.mobileUISize)
                }
            }
            if event == "pext" {
                self.handlePextPacket(argsJson: argsJson)
                return
            }

            if event != "packetFromServer" && event != "packet" {
                self.appendLog("[\(event)] \(argsJson.prefix(120))")
            }
        }
    }

    private func handlePextPacket(argsJson: String) {
        guard let outerData = argsJson.data(using: .utf8),
              let outerArr = try? JSONSerialization.jsonObject(with: outerData) as? [Any],
              let pktStr = outerArr.first as? String,
              let pktData = pktStr.data(using: .utf8),
              let root = try? JSONSerialization.jsonObject(with: pktData) as? [String: Any],
              let params = root["params"] as? [String: Any],
              (params["type"] as? String) == "json",
              let dataObj = params["dataObj"] as? [String: Any],
              let cmd = dataObj["cmd"] as? String else {
            return
        }

        switch cmd {
        case "dropItem":
            guard let items = dataObj["items"] as? [String: Any] else { return }
            let uiWhitelist = autoDropsEnabled ? Set(dropWhitelist.map { $0.trimmingCharacters(in: .whitespacesAndNewlines).lowercased() }) : Set<String>()
            let combined = scriptDropWhitelist.union(uiWhitelist)
            for (key, rawVal) in items {
                guard let item = rawVal as? [String: Any] else { continue }
                let itemId = (item["ItemID"] as? NSNumber)?.intValue ?? Int("\(item["ItemID"] ?? key)") ?? 0
                let name = ((item["sName"] as? String) ?? "").trimmingCharacters(in: .whitespacesAndNewlines)
                guard itemId > 0, !name.isEmpty else { continue }
                activeDrops[itemId] = name
                if combined.contains(name.lowercased()) || combined.contains("\(itemId)") {
                    bot.sendDropPickup(itemId: itemId)
                }
            }
        case "getDrop":
            let itemId = (dataObj["ItemID"] as? NSNumber)?.intValue ?? Int("\(dataObj["ItemID"] ?? 0)") ?? 0
            let ok = ((dataObj["bSuccess"] as? NSNumber)?.intValue ?? Int("\(dataObj["bSuccess"] ?? 0)") ?? 0) == 1
            if ok && itemId > 0 {
                activeDrops.removeValue(forKey: itemId)
            }
        case "loadBank":
            if dataObj["items"] != nil {
                bankLoadedFromPacket = true
            }
        default:
            break
        }
    }

    private lazy var botLogURL: URL = {
        let fm = FileManager.default
        let appSupport = fm.urls(for: .applicationSupportDirectory, in: .userDomainMask).first!
        let dir = appSupport.appendingPathComponent("AQMS", isDirectory: true)
        try? fm.createDirectory(at: dir, withIntermediateDirectories: true)
        return dir.appendingPathComponent("aqms_bot.log")
    }()

    private static let logFileQueue = DispatchQueue(label: "com.wstratos.aqms.log", qos: .utility)
    private static let logTimeFormatter: DateFormatter = {
        let df = DateFormatter()
        df.dateFormat = "HH:mm:ss"
        return df
    }()

    func appendLog(_ line: String) {
        let secret = secretLock.withLock { cachedPrimarySecret }
        let safeLine = SecurityScrubber.scrub(line, knownSecrets: secret.isEmpty ? [] : [secret])
        let now = Date()
        let url = botLogURL
        let applyUI: (String) -> Void = { [weak self] entry in
            guard let self else { return }
            self.lastStatus = safeLine
            self.logs.append(entry)
            if self.logs.count > 200 {
                self.logs.removeFirst(self.logs.count - 200)
            }
        }
        let formatAndWrite: (String) -> Void = { entry in
            Self.logFileQueue.async {
                if let data = (entry + "\n").data(using: .utf8) {
                    if let attrs = try? FileManager.default.attributesOfItem(atPath: url.path),
                       let size = attrs[.size] as? Int, size > 256 * 1024 {
                        try? data.write(to: url, options: .atomic)
                        try? FileManager.default.setAttributes([.posixPermissions: 0o600], ofItemAtPath: url.path)
                    } else if let fh = try? FileHandle(forWritingTo: url) {
                        fh.seekToEndOfFile()
                        fh.write(data)
                        try? fh.close()
                    } else {
                        try? data.write(to: url, options: .atomic)
                        try? FileManager.default.setAttributes([.posixPermissions: 0o600], ofItemAtPath: url.path)
                    }
                }
            }
        }
        if Thread.isMainThread {
            let entry = "[\(Self.logTimeFormatter.string(from: now))] \(safeLine)"
            formatAndWrite(entry)
            applyUI(entry)
        } else {
            DispatchQueue.main.async {
                let entry = "[\(Self.logTimeFormatter.string(from: now))] \(safeLine)"
                formatAndWrite(entry)
                applyUI(entry)
            }
        }
    }

    func logoutUser() {
        manualLogoutRequested = true
        pendingRejoinMap = nil
        activeDrops.removeAll()
        bankLoadedFromPacket = false
        bot.logout()
    }

    private func attemptAutoReconnectIfNeeded(currentlyLoggedIn: Bool) {
        guard autoReconnectEnabled, !manualLogoutRequested, !isLoggingIn else { return }
        guard !savedUsername.isEmpty, !savedPassword.isEmpty else { return }
        let kicked = bot.isKicked
        guard kicked || (wasLoggedIn && !currentlyLoggedIn) else { return }

        let now = Date()
        reconnectTimestamps = reconnectTimestamps.filter { now.timeIntervalSince($0) < 600 }
        guard reconnectTimestamps.count < 3 else {
            appendLog("[AFK] Reached 3 reconnect attempts in 10 min - pausing Auto-Reconnect")
            wasLoggedIn = false
            return
        }
        reconnectTimestamps.append(now)
        wasLoggedIn = false
        if !lastGoodMap.isEmpty {
            pendingRejoinMap = lastGoodMap
        }
        appendLog("[AFK] Disconnected (\(kicked ? "kicked" : "offline")) -> reconnecting (\(reconnectTimestamps.count)/3)...")
        bot.logout()
        DispatchQueue.main.asyncAfter(deadline: .now() + 2.0) { [weak self] in
            self?.loginAndConnect()
        }
    }

    private func updateTelemetry() {
        var info = task_vm_info_data_t()
        var count = mach_msg_type_number_t(MemoryLayout<task_vm_info_data_t>.size / MemoryLayout<natural_t>.size)
        let kr = withUnsafeMutablePointer(to: &info) { ptr in
            ptr.withMemoryRebound(to: integer_t.self, capacity: Int(count)) { intPtr in
                task_info(mach_task_self_, task_flavor_t(TASK_VM_INFO), intPtr, &count)
            }
        }
        if kr == KERN_SUCCESS {
            ramMB = Double(info.phys_footprint) / (1024.0 * 1024.0)

            if ramMB >= 550.0, player != nil, Date().timeIntervalSince(lastAutoTrimDate) >= 180.0 {
                lastAutoTrimDate = Date()
                if let p = player {
                    aqms_player_trim_memory(p, false)
                    appendLog(String(format: "[Mem] Auto-trim triggered at %.0f MB", ramMB))
                }
            }
        }

        switch ProcessInfo.processInfo.thermalState {
        case .nominal: thermalLabel = "Nominal"
        case .fair: thermalLabel = "Fair"
        case .serious: thermalLabel = "Serious"
        case .critical: thermalLabel = "Critical"
        @unknown default: thermalLabel = "Unknown"
        }

        let level = UIDevice.current.batteryLevel
        if level >= 0 {
            batteryPercent = Int((level * 100.0).rounded())
        }

        if isLoaded, let p = player {
            measuredFps = Int(aqms_player_measured_fps(p).rounded())

            let ticks = aqms_player_tick_count(p)
            if ticks == lastObservedTickCount {
                stalledTickCycles += 1
                if stalledTickCycles == 8 {
                    appendLog("[Watch] Warning: game loop stalled for 16s")
                }
            } else {
                lastObservedTickCount = ticks
                stalledTickCycles = 0
            }

            let logged = bot.isLoggedIn
            isLoggedIn = logged
            if logged {
                wasLoggedIn = true
                if !didAssertStageAlign {
                    didAssertStageAlign = true
                    _ = callExternal(name: "setGameObject", argsJson: "[\"stage.scaleMode\",\"showAll\"]")
                    _ = callExternal(name: "setGameObject", argsJson: "[\"stage.align\",\"\"]")
                }
                if !didSyncMobileControls {
                    didSyncMobileControls = true
                    bot.setMobileControls(mobileControlsEnabled)
                    if mobileControlsEnabled && mobileUISize > 0 {
                        bot.applyMobileUISize(mobileUISize)
                    }
                }
                playerName = bot.username
                mapName = bot.mapName
                playerCell = bot.cell
                playerHP = bot.health
                playerMaxHP = bot.maxHealth
                playerMP = bot.mana
                playerMaxMP = bot.maxMana
                if autoDropsEnabled && !dropWhitelist.isEmpty {
                    bot.pickupMatchingDrops(dropWhitelist)
                    bot.rejectDropsExcept(dropWhitelist)
                }

                if lagKillerEnabled { bot.setKillLag(true) }
                if hidePlayersEnabled { bot.setHidePlayers(true) }
                if noFxEnabled { bot.setDisableFX(true) }
                if infiniteRangeEnabled { bot.applyInfiniteRange() }
                if skipCutscenesEnabled && bot.hasActiveCutscene { bot.skipCutscenes() }
                if !mapName.isEmpty {
                    lastGoodMap = mapName
                    lastGoodCell = playerCell.isEmpty ? "Enter" : playerCell
                    let curPad = bot.pad
                    lastGoodPad = curPad.isEmpty ? "Spawn" : curPad
                }
                if let rejoin = pendingRejoinMap, !rejoin.isEmpty {
                    pendingRejoinMap = nil
                    appendLog("[AFK] Back online -> rejoining \(rejoin) (\(lastGoodCell))")
                    bot.join(rejoin, cell: lastGoodCell, pad: lastGoodPad)
                }
                if showAuraHud && !isHeadless {
                    playerAuras = AuraClassifier.parse(bot.rawAuras(forTarget: false))
                    targetAuras = AuraClassifier.parse(bot.rawAuras(forTarget: true))
                } else if !playerAuras.isEmpty || !targetAuras.isEmpty {
                    playerAuras = []
                    targetAuras = []
                }
            } else {
                if !playerAuras.isEmpty || !targetAuras.isEmpty {
                    playerAuras = []
                    targetAuras = []
                }
                if !activeDrops.isEmpty { activeDrops.removeAll() }
                if bankLoadedFromPacket { bankLoadedFromPacket = false }
                didSyncMobileControls = false
                attemptAutoReconnectIfNeeded(currentlyLoggedIn: false)
            }
        }
    }
}
