<!--
  copyright: © 2026 Wstratos & Nguyen Gia Bao. All rights reserved.
  rights_holder: Wstratos & Nguyen Gia Bao
  scope: AQMS (MIT/GPL-3.0 open-source iOS host) x SKADI Assistant (proprietary All Rights Reserved partner module)
-->

<div align="center">

<p>
  <img src="Assets/aqms-icon.png" width="96" height="96" alt="AQMS" />
  &nbsp;&nbsp;&nbsp;
  <img src="Assets/skadi-icon.png" width="96" height="96" alt="SKADI Assistant" />
</p>

<h1>AQMS × SKADI Assistant</h1>

<p>Native iOS AQW Client & Non-JIT Automation Suite</p>

<p>
  Designed directly for Apple hardware, AQMS pairs a native Metal Flash runtime with non-JIT JavaScriptCore, Grimoire .gbot execution, and SKADI Raw-TCP in a single sideloadable .ipa.
</p>

<p>
  AQMS <code>v1.0.2</code> · SKADI Assistant · iOS 16+ (<code>arm64</code>) & PlayCover (Apple Silicon) · <code>Mugetsu 3.0.0</code> core
</p>

<p>
  <img src="https://img.shields.io/badge/platform-iOS%20arm64%20%7C%20PlayCover-007ACC?style=flat-square" alt="Platform" />
  <img src="https://img.shields.io/badge/iOS-16%2B-4CBB17?style=flat-square" alt="iOS 16+" />
  <img src="https://img.shields.io/badge/core-Mugetsu%203.0.0-E05D44?style=flat-square" alt="Mugetsu 3.0.0" />
  <img src="https://img.shields.io/badge/engines-JS%20%2B%20.gbot%20Non--JIT-2E8B57?style=flat-square" alt="Non-JIT Engines" />
  <img src="https://img.shields.io/badge/AQMS-v1.0.2%20MIT-2E8B57?style=flat-square" alt="AQMS v1.0.2 MIT" />
  <img src="https://img.shields.io/badge/SKADI-All%20Rights%20Reserved-555555?style=flat-square" alt="SKADI All Rights Reserved" />
</p>

<p>
  <a href="#tiếng-việt">Tiếng Việt</a> ·
  <a href="#english">Full English below</a> ·
  <a href="SIDESTORE_GUIDE.md">SideStore / AltStore Guide</a> ·
  <a href="COPYRIGHT.md">Copyright & Licenses</a>
</p>

<h3><a href="https://github.com/WStratos1101/AQMS/releases/latest">Download Latest (Releases)</a> · <a href="https://github.com/WStratos1101/AQMS/releases">All Releases</a></h3>

<p>
  Latest: <a href="https://github.com/WStratos1101/AQMS/releases/tag/v1.0.2">AQMS v1.0.2 × SKADI Assistant</a>. Sideload <code>AQMS-iOS.ipa</code> on iPhone / iPad via SideStore, AltStore, or Sideloadly, or run natively on Apple Silicon Macs through PlayCover.
</p>

<p><em>Vietnamese guide first (<a href="#english">jump to Full English below</a>).</em></p>

</div>

---

<a id="tiếng-việt"></a>
## Tiếng Việt

Trước đây, người chơi AdventureQuest Worlds trên iPhone và iPad gần như không có giải pháp ổn định để vừa trải nghiệm đồ họa mượt mà, vừa chạy hệ thống kịch bản tự động do giới hạn không cấp quyền JIT của iOS. AQMS × SKADI Assistant được thiết kế thuần cho nền tảng Apple với lõi dựng hình Ruffle/Metal hợp nhất cùng tiến trình, hai bộ thông dịch không cần JIT (JavaScriptCore và Grimoire `.gbot`), chế độ treo máy OLED tiết kiệm pin và lõi SKADI Raw-TCP chạy tối đa 7 tài khoản phụ hoàn toàn không tiêu tốn GPU.

### Hỗ trợ thiết bị & Phân tách thành phần

- iPhone / iPad (iOS 16.0 trở lên, kiến trúc `arm64`, khuyến nghị từ iPhone X trở lên): Cài đặt cá nhân bằng tệp `.ipa` qua SideStore, AltStore hoặc Sideloadly.
- Mac Apple Silicon (`M1 / M2 / M3 / M4`, thông qua PlayCover): Chạy trực tiếp bản `AQMS-iOS.ipa` ký ad-hoc, hỗ trợ đầy đủ thao tác chuột, cuộn danh sách, gõ phím tiếng Anh chuẩn HID ngay cả khi bật bộ gõ macOS và đồng bộ toàn bộ kịch bản.
- Phân tách rõ giữa AQMS và SKADI Assistant:
  - AQMS là nhánh phát triển mã nguồn mở cho iOS (MIT) xây dựng trên nền tảng `MacSkua`, `auqw/skua`, `ArrowDev123/Skua`, `VibeSkua`, `Bonxie` và tham khảo trải nghiệm di động từ `Arglax/MVS (MoVibeSkua)`. Riêng thư viện tĩnh `rust-core` (`libaqms_player.a`) tuân theo giấy phép của Ruffle (MIT/Apache-2.0) và `skua-mugetsu` (GPL-3.0).
  - SKADI Assistant (`skadi-ios/`) là module đối tác độc lập, mã nguồn đóng (All Rights Reserved) do Wstratos và Nguyễn Gia Bảo sở hữu độc quyền ([WStratos1101/SKADI](https://github.com/WStratos1101/SKADI)). Các giấy phép mã nguồn mở MIT/GPL-3.0 của AQMS không áp dụng cho SKADI Assistant (xem chi tiết tại [LICENSE-SKADI](LICENSE-SKADI) và [COPYRIGHT.md](COPYRIGHT.md)).

> Lưu ý về nguồn gốc (Unofficial Fork): Bản port iOS này được thực hiện tự phát từ mã nguồn mở cộng đồng và chưa xin phép trước các tác giả thượng nguồn của Skua, VibeSkua, Bonxie hay MoVibeSkua. Nếu tác giả gốc có yêu cầu chỉnh sửa hoặc gỡ bỏ, vui lòng mở Issue hoặc liên hệ trực tiếp để nhóm xử lý kịp thời.

---

### Kiến trúc & Tính năng nổi bật

<details open>
<summary>Các thành phần cốt lõi ở v1.0.2 (nhấn để thu gọn / mở rộng)</summary>

| Hạng mục | Chi tiết kỹ thuật |
| --- | --- |
| Lõi dựng hình Metal hợp nhất (`rust-core/`) | Thư viện tĩnh `libaqms_player.a` (`aarch64-apple-ios`) dựa trên Mugetsu `3.0.0-skua.1` (Ruffle `0.8.0` + Metal), giao tiếp `ExternalInterface` trực tiếp qua C ABI nội bộ (`aqms_player.h`), hỗ trợ Flash Anti-Aliasing, nội suy 60 FPS theo `CADisplayLink`, cuộn danh sách bằng cảm ứng (`MouseWheel`) và chủ động giải phóng VRAM/SWF để tránh bị iOS Jetsam ngắt ứng dụng. |
| Bộ thông dịch JavaScriptCore & Roslyn Transpiler (`scripts-bundle/`) | Công cụ `AQMS.Transpiler` (`.NET 10` Roslyn AST) chuyển đổi kho kịch bản C# `auqw/Scripts` sang hơn 1.920 mô-đun JS chạy trực tiếp trên JavaScriptCore không cần JIT, tích hợp sẵn `CoreBotsRuntime`, đọc trực tiếp thông tin Merge Shop, Reputation, Quest Tree, Bank, Inventory, Auras và tự động nhặt vật phẩm rơi qua gói tin `pext` thật. Hỗ trợ tự động đồng bộ và cập nhật quest/script mới hằng ngày ngay trong ứng dụng mà không cần cài lại `.ipa`. |
| Trình chạy Grimoire `.gbot` thuần Swift (`gbots-bundle/`) | Tích hợp sẵn 207 kịch bản `.gbot` cùng trình nhập tệp từ ứng dụng Files trên iOS, hỗ trợ đầy đủ hệ thống lệnh chiến đấu, biến động, điều kiện câu lệnh, tự động ghi đè Room ID trong gói tin và giãn nhịp gói tin chống giới hạn máy chủ AQW. |
| <img src="Assets/skadi-icon.png" width="16" height="16" alt="SKADI" align="absmiddle" /> SKADI Assistant (`skadi-ios/`) | Module Raw-TCP không sử dụng GPU, hỗ trợ tối đa 7 tài khoản chạy song song ở hai chế độ tách biệt: Assistant (`Follow`/`Leech`, đồng bộ mục tiêu theo Leader, Smart Heal, Anti-Counter, Ultra Boss Lock) và Headless Bot (chạy `.gbot` hoặc JS đồng loạt cho cả tổ đội). |
| Giao diện di động & Chế độ treo máy OLED | Thanh điều hướng phẳng chuẩn Apple HIG với nút `MENU` kéo thả sát mép màn hình mở ngăn kéo 6 mục (`Bot`, `Scripts`, `Tools`, `SKADI`, `Config`, `Logs`), Aura HUD trực quan (`NO HEAL` / `TAUNT` / `ENRAGE`), 5 ô lưu trang bị Loadouts, danh sách ghim Quest, lưu mật khẩu bằng iOS Keychain, tự động kết nối lại khi mất mạng và chế độ OLED AFK hạ xuống 2 FPS kèm dịch chuyển điểm ảnh chống lưu ảnh màn hình. |

</details>

---

### Hướng dẫn cài đặt (Sideload cá nhân)

AQMS chỉ phục vụ mục đích sử dụng cá nhân và học tập, không phát hành trên App Store.

#### Cách 1: Cài & cập nhật 1 chạm trên iPhone / iPad qua SideStore / AltStore Source (Khuyên dùng)

Thêm nguồn AQMS Source 1 lần duy nhất vào **SideStore** hoặc **AltStore** để cập nhật các phiên bản mới trực tiếp trên iPhone/iPad mà không cần tải `.ipa` hay chạy lại Sideloadly:

```text
https://raw.githubusercontent.com/WStratos1101/AQMS/main/altstore-source.json
```

Xem hướng dẫn chi tiết từng bước tại [SIDESTORE_GUIDE.md](SIDESTORE_GUIDE.md).

#### Cách 2: Cài thủ công bằng tệp `.ipa` (Sideloadly / AltStore / SideStore)

| Bước | Thao tác thực hiện |
| --- | --- |
| 1. Chuẩn bị tệp | Tải `AQMS-iOS.ipa` từ trang [Releases](https://github.com/WStratos1101/AQMS/releases/latest). |
| 2. Ký và cài đặt | Mở SideStore, AltStore hoặc Sideloadly trên máy tính hoặc thiết bị, chọn `AQMS-iOS.ipa` và ký bằng Apple ID cá nhân. |
| 3. Tin cậy chứng chỉ | Trên iPhone / iPad, vào `Settings` → `General` → `VPN & Device Management`, chọn hồ sơ nhà phát triển tương ứng và bấm `Trust`. |
| 4. Khởi chạy | Mở biểu tượng AQMS trên màn hình chính, đăng nhập game và bấm nút `MENU` ở cạnh phải để quản lý bot. |

> Giới hạn chứng chỉ 7 ngày & Developer Mode trên iOS: Khi cài bằng Apple ID miễn phí (Sideloadly, AltStore, SideStore), chứng chỉ ứng dụng chỉ có hiệu lực 7 ngày và iOS 16+ yêu cầu bật `Developer Mode` một lần duy nhất. Đây là cơ chế khóa cứng ở cấp hệ điều hành của Apple áp dụng cho mọi ứng dụng cài ngoài App Store (không thể vượt qua bằng mã nguồn bên trong ứng dụng). Khi hết 7 ngày, chỉ cần gia hạn hoặc cài đè cùng Bundle ID `com.wstratos.aqms` để giữ nguyên toàn bộ cấu hình, Loadouts và dữ liệu Keychain. Bạn có thể bật tự động gia hạn qua Wi-Fi (Sideloadly / AltStore / SideStore), hoặc ký bằng tài khoản Apple Developer / chứng chỉ UDID trả phí (hạn 365 ngày).

#### Cách 3: Chạy trên Mac Apple Silicon qua PlayCover

1. Tải bản `AQMS-iOS.ipa` mới nhất (hoặc tự biên dịch với cờ `./build-ios.sh --adhoc`).
2. Kéo trực tiếp tệp `AQMS-iOS.ipa` vào cửa sổ ứng dụng PlayCover để PlayCover tự đóng gói sandbox và thư viện `PlayTools`.
3. Mở AQMS từ danh sách ứng dụng của PlayCover. Không dùng lệnh `codesign` thủ công lên tệp `.app` bên trong thư mục PlayCover vì sẽ làm mất entitlement sandbox.

#### Tự biên dịch từ mã nguồn (An toàn cho máy Mac 8 GB RAM)

Mọi bước biên dịch được thiết kế chạy tuần tự nhằm kiểm soát bộ nhớ RAM ổn định:

```bash
# 1. Tạo lại project Xcode khi thêm hoặc xóa tệp Swift
xcodegen generate --spec ios-app/project.yml --project ios-app

# 2. Biên dịch bản .ipa chưa ký (dùng cho Sideloadly / AltStore / SideStore)
./build-ios.sh

# Hoặc bản ký ad-hoc (dùng cho PlayCover trên Mac Apple Silicon)
./build-ios.sh --adhoc
```

Tệp xuất ra nằm tại `out/AQMS-iOS.ipa`. Để biên dịch lại bộ kịch bản JS từ kho `auqw/Scripts`:

```bash
dotnet run -c Release --project transpiler/RoslynTranspiler/AQMS.Transpiler.csproj -- \
    /path/to/auqw-Scripts \
    scripts-bundle
```

> Quyền riêng tư: Toàn bộ thông tin đăng nhập (lưu trong iOS Keychain), trang bị Loadouts, nhật ký và kịch bản cá nhân đều được lưu hoàn toàn cục bộ trên thiết bị, không gửi về bất kỳ máy chủ bên thứ ba nào.

---

### Xử lý sự cố (Troubleshooting)

<details open>
<summary>Các vấn đề thường gặp và hướng khắc phục nhanh</summary>

1. Không mở được ứng dụng trên PlayCover sau khi cập nhật:
   - Tắt hoàn toàn AQMS trước khi cài đè, sau đó kéo trực tiếp tệp `AQMS-iOS.ipa` mới vào PlayCover thay vì tự sao chép hay ký đè tệp nhị phân.
2. Cảnh báo `Please slow down` trong khung chat AQW:
   - Bộ điều phối gói tin của AQMS đã giãn nhịp tự động 750ms đến 1400ms cho các lệnh nhận/trả nhiệm vụ, mua đồ và chuyển bản đồ. Tránh bấm thao tác thủ công trùng thời điểm khi bot đang chạy vòng lặp nhiệm vụ.
3. Giảm nhiệt và tiết kiệm pin khi cắm máy dài giờ trên iPhone:
   - Bật `NoFXAll` và `LagKiller` trong tab `Config`, hạ `Target FPS` xuống `30`, hoặc kích hoạt chế độ `AFK` (màn hình đen OLED, 2 FPS). Khi cần thoát chế độ AFK, giữ màn hình 1.5 giây, chạm 3 lần, lắc máy hoặc bấm nút âm lượng/nguồn.
4. Cập nhật kho kịch bản JS mới nhất mà không cần cài lại `.ipa`:
   - Mở `MENU` → tab `Scripts` → chọn nhánh `JS` và nhấn nút làm mới ở góc phải ô tìm kiếm để tải trực tiếp `manifest.json` từ kho GitHub.

</details>

---

### Ghi công (Credits)

- [WStratos1101/MacSkua](https://github.com/WStratos1101/MacSkua): Nền tảng tối ưu cốt lõi và thượng nguồn trực tiếp của AQMS (kiến trúc Metal, cơ chế Abyssal Zero-Render, trình chạy `.gbot`, tối ưu bộ nhớ cho máy 8 GB RAM và cầu nối `skua.swf`).
- [auqw/skua](https://github.com/auqw/skua): Framework Skua gốc, lõi tự động hóa AS3 (`skua.swf`) và hệ sinh thái kịch bản cộng đồng.
- [ArrowDev123/Skua](https://github.com/ArrowDev123/Skua): Nền tảng kiến trúc Skua đa nền tảng.
- [NinjaXz/VibeSkua](https://github.com/NinjaXz/VibeSkua): Dự án VibeSkua thượng nguồn và mô hình điều phối bot.
- [retr0gr4d3/Bonxie](https://github.com/retr0gr4d3/Bonxie): Nền tảng tích hợp cầu nối Ruffle/Skua và các tiện ích kiểm thử tham chiếu.
- [Arglax/MVS (MoVibeSkua)](https://github.com/Arglax/MVS): Tham khảo thiết kế trải nghiệm di động (cuộn cảm ứng, Aura HUD, 5 ô Loadouts, Mobile Quests và cơ chế tự kết nối lại AFK).
- [Ruffle](https://ruffle.rs/) & [mugetsu](https://github.com/mugetsu-aqw/mugetsu) / [skua-mugetsu](https://github.com/retr0gr4d3/skua-mugetsu): Trình giả lập Flash thuần Rust/Metal làm nền tảng cho `libaqms_player.a`.
- Wstratos & Nguyễn Gia Bảo: Xây dựng kiến trúc AQMS cho iOS (`aarch64-apple-ios` + Metal), cầu nối FFI nội bộ, bộ thông dịch JS và `.gbot` không cần JIT, công cụ chuyển mã Roslyn AST, phát triển SKADI Assistant và kiểm thử toàn hệ thống.

### Bản quyền, Giấy phép & Miễn trừ trách nhiệm

| Thành phần | Quyền sở hữu / Dự án gốc | Giấy phép |
| --- | --- | --- |
| SKADI Assistant (`skadi-ios/`) | Bản quyền thuộc về Wstratos và Nguyễn Gia Bảo ([WStratos1101/SKADI](https://github.com/WStratos1101/SKADI)) | Độc quyền, All Rights Reserved ([LICENSE-SKADI](LICENSE-SKADI)) |
| Vỏ ứng dụng AQMS, bộ chạy JS/`.gbot` & Roslyn Transpiler | `WStratos1101/MacSkua`, `auqw/skua`, `ArrowDev123/Skua`, `VibeSkua`, `Bonxie`, `Arglax/MVS`, bản port iOS bởi Wstratos & Nguyễn Gia Bảo | MIT ([LICENSE](LICENSE)) |
| Thư viện lõi `rust-core/` (`libaqms_player.a`) | [Ruffle](https://github.com/ruffle-rs/ruffle) & [skua-mugetsu](https://github.com/retr0gr4d3/skua-mugetsu) | MIT/Apache-2.0 & GPL-3.0 |

Wstratos và Nguyễn Gia Bảo không nhận bản quyền lên mã nguồn nền của các dự án thượng nguồn. Toàn bộ tài nguyên, dữ liệu và sở hữu trí tuệ của trò chơi thuộc về Artix Entertainment, LLC.

Chỉ sử dụng cho mục đích học tập và cá nhân. Việc sử dụng phần mềm tự động hóa có thể vi phạm Điều khoản Dịch vụ của trò chơi; người dùng hoàn toàn tự chịu trách nhiệm với mọi rủi ro liên quan đến tài khoản. Phần mềm được cung cấp nguyên trạng (*"as is"*), không đi kèm bất kỳ bảo đảm nào.

---
---

<a id="english"></a>
## English

Running AdventureQuest Worlds smoothly on iPhone and iPad alongside full script automation has historically been blocked by iOS non-JIT restrictions and the lack of a native Flash runtime. AQMS × SKADI Assistant brings an in-process Ruffle/Metal engine, dual non-JIT automation runtimes (JavaScriptCore and Grimoire `.gbot`), OLED AFK mode, and a 0% GPU Raw-TCP companion engine together in one clean sideloadable `.ipa`.

### Device Support & Module Separation

- iPhone / iPad (iOS 16.0 or newer, `arm64`, iPhone X or newer recommended): Personal sideload via SideStore, AltStore, or Sideloadly.
- Apple Silicon Mac (`M1 / M2 / M3 / M4` via PlayCover): Runs `AQMS-iOS.ipa` natively with full mouse interaction, list scrolling, US-QWERTY HID keyboard input independent of macOS IME state, and full script parity.
- Strict separation between AQMS and SKADI Assistant:
  - AQMS is an open-source (MIT) iOS port building upon `MacSkua`, `auqw/skua`, `ArrowDev123/Skua`, `VibeSkua`, `Bonxie`, and mobile UX references from `Arglax/MVS (MoVibeSkua)`. The Rust static library in `rust-core/` (`libaqms_player.a`) follows Ruffle (MIT/Apache-2.0) and `skua-mugetsu` (GPL-3.0).
  - SKADI Assistant (`skadi-ios/`) is an independent proprietary module (All Rights Reserved) owned exclusively by Wstratos & Nguyen Gia Bao ([WStratos1101/SKADI](https://github.com/WStratos1101/SKADI)). The MIT and GPL-3.0 licenses governing AQMS do not apply to SKADI Assistant (see [LICENSE-SKADI](LICENSE-SKADI) and [COPYRIGHT.md](COPYRIGHT.md)).

> Unofficial Fork Disclaimer: This iOS port was developed independently from community open-source codebases without prior permission from the maintainers of Skua, VibeSkua, Bonxie, or MoVibeSkua. If any upstream author requests modifications or removal, please open an issue or reach out directly and it will be addressed promptly.

---

### Architecture & Key Features

<details open>
<summary>Core capabilities in v1.0.2 (click to collapse / expand)</summary>

| Area | Technical Details |
| --- | --- |
| In-Process Metal Flash Core (`rust-core/`) | Native `arm64` static library (`libaqms_player.a`) powered by Mugetsu `3.0.0-skua.1` (Ruffle `0.8.0` + Metal) with direct in-process `ExternalInterface` C ABI (`aqms_player.h`), Flash Anti-Aliasing, 60 FPS `CADisplayLink` frame interpolation, touch-swipe `MouseWheel` scrolling, and proactive VRAM/SWF memory trimming to prevent iOS Jetsam terminations. |
| Non-JIT JavaScriptCore & Roslyn Transpiler (`scripts-bundle/`) | `.NET 10` Roslyn AST tool (`AQMS.Transpiler`) converts the `auqw/Scripts` C# corpus into over 1,920 JavaScriptCore-validated modules backed by `CoreBotsRuntime`, live Flash readers (Merge Shops, Factions, Quest Tree, Bank, Inventory, Auras), and live `pext` drop auto-pickup. Includes daily auto-sync and in-app quest/script updates without rebuilding the `.ipa`. |
| Native Swift Grimoire `.gbot` Engine (`gbots-bundle/`) | Bundles 207 `.gbot` scripts alongside an iOS Files importer with full command, statement, variable resolution, dynamic Room ID packet rewriting, and server-safe packet pacing. |
| <img src="Assets/skadi-icon.png" width="16" height="16" alt="SKADI" align="absmiddle" /> SKADI Assistant (`skadi-ios/`) | 0% GPU Raw-TCP companion engine supporting up to 7 concurrent accounts across two dedicated modes: Assistant (`Follow`/`Leech`, Leader synchronization, Smart Heal, Anti-Counter, Ultra Boss Lock) and Headless Bot (parallel `.gbot` or JS execution across the squad). |
| Tactical Mobile UI & OLED AFK Mode | Apple HIG-aligned draggable edge `MENU` handle opening a 6-tab drawer (`Bot`, `Scripts`, `Tools`, `SKADI`, `Config`, `Logs`), live Aura HUD (`NO HEAL` / `TAUNT` / `ENRAGE`), 5-Slot Gear Loadouts with automatic bank unbanking, Mobile Quest pinning, iOS Keychain credential storage, AFK Auto-Reconnect, and 2 FPS OLED burn-in-safe AFK overlay. |

</details>

---

### Installation & Sideloading (Personal Use Only)

AQMS is intended strictly for personal and educational sideloading and is not distributed through the App Store.

#### Option 1: One-Tap Install & Updates via SideStore / AltStore Source (Recommended)

Add the AQMS Source once in **SideStore** or **AltStore** to receive future updates directly on your iPhone/iPad without manually downloading `.ipa` files or re-running Sideloadly:

```text
https://raw.githubusercontent.com/WStratos1101/AQMS/main/altstore-source.json
```

See the full step-by-step walkthrough in [SIDESTORE_GUIDE.md](SIDESTORE_GUIDE.md).

#### Option 2: Manual `.ipa` Sideload (Sideloadly / AltStore / SideStore)

| Step | Action |
| --- | --- |
| 1. Download | Get `AQMS-iOS.ipa` from [Releases](https://github.com/WStratos1101/AQMS/releases/latest). |
| 2. Sideload | Open SideStore, AltStore, or Sideloadly, select `AQMS-iOS.ipa`, and sign with your personal Apple ID. |
| 3. Trust profile | On your device, open `Settings` → `General` → `VPN & Device Management`, select your developer certificate, and tap `Trust`. |
| 4. Launch | Open AQMS from the Home Screen, sign into the game, and tap the right-edge `MENU` handle to configure automation. |

> 7-Day Signing Limit & Developer Mode on iOS: When sideloaded with a free Apple ID (Sideloadly, AltStore, or SideStore), app provisioning profiles expire every 7 days and iOS 16+ requires enabling `Developer Mode` once. This is an OS-level code-signing restriction enforced by Apple for all non-App Store apps and cannot be bypassed in app code. Re-signing or refreshing with the same Bundle ID (`com.wstratos.aqms`) preserves all local settings, Loadouts, and Keychain credentials. You can enable Wi-Fi auto-refresh (Sideloadly / AltStore / SideStore) or sign with a paid Apple Developer / UDID certificate for 365-day validity.

#### Option 3: Run on Apple Silicon Mac via PlayCover

1. Download the latest `AQMS-iOS.ipa` (or build locally with `./build-ios.sh --adhoc`).
2. Drag `AQMS-iOS.ipa` directly into PlayCover so PlayCover applies its app-sandbox entitlements and injects `PlayTools`.
3. Launch AQMS from PlayCover. Avoid manually re-signing the installed `.app` bundle inside PlayCover's directory, as doing so strips sandbox entitlements.

#### Building from Source (Sequential, 8 GB RAM Safe)

```bash
# 1. Regenerate the Xcode project after adding or removing Swift files
xcodegen generate --spec ios-app/project.yml --project ios-app

# 2. Build unsigned .ipa (for Sideloadly / AltStore / SideStore)
./build-ios.sh

# Or build ad-hoc signed .ipa (for PlayCover on Apple Silicon Macs)
./build-ios.sh --adhoc
```

Output package: `out/AQMS-iOS.ipa`. To re-transpile `auqw/Scripts` into a fresh JS bundle:

```bash
dotnet run -c Release --project transpiler/RoslynTranspiler/AQMS.Transpiler.csproj -- \
    /path/to/auqw-Scripts \
    scripts-bundle
```

> Privacy: All credentials (stored in iOS Keychain), gear loadouts, logs, and user scripts remain strictly local on your device. No telemetry or account data is ever transmitted to external servers.

---

### Troubleshooting

<details open>
<summary>Common issues & quick fixes</summary>

1. PlayCover fails to launch after updating:
   - Quit AQMS completely before updating, then drop the new `AQMS-iOS.ipa` into PlayCover rather than overwriting or manually signing the inner `.app` binary.
2. `Please slow down` messages in AQW chat:
   - AQMS enforces automatic 750ms to 1400ms packet pacing on quest, shop, and map transfer operations. Avoid clicking overlapping manual actions while a quest script is actively running.
3. Thermal and battery optimization for overnight sessions on iPhone:
   - Enable `NoFXAll` and `LagKiller` in `Config`, lower `Target FPS` to `30`, or switch to OLED `AFK` mode (2 FPS zero-render). Wake anytime via 1.5s long-press, triple-tap, device shake, or hardware volume/power buttons.
4. Updating JS scripts without rebuilding the `.ipa`:
   - Open `MENU` → `Scripts` → `JS` and tap the refresh button beside the search bar to pull the latest `manifest.json` directly from GitHub.

</details>

---

### Credits

- [WStratos1101/MacSkua](https://github.com/WStratos1101/MacSkua): Core optimization foundation and direct upstream of AQMS (Metal architecture, Abyssal Zero-Render, `.gbot` execution model, 8 GB RAM memory discipline, and `skua.swf` bridge design).
- [auqw/skua](https://github.com/auqw/skua): Original Skua framework, AS3 bridge (`skua.swf`), and community script ecosystem.
- [ArrowDev123/Skua](https://github.com/ArrowDev123/Skua): Cross-platform Skua architecture foundation.
- [NinjaXz/VibeSkua](https://github.com/NinjaXz/VibeSkua): Upstream VibeSkua client and automation design.
- [retr0gr4d3/Bonxie](https://github.com/retr0gr4d3/Bonxie): Ruffle/Skua bridge integration reference and shared testing utilities.
- [Arglax/MVS (MoVibeSkua)](https://github.com/Arglax/MVS): Mobile UX references including touch swipe-scrolling, Aura HUD, 5-Slot Loadouts, Mobile Quests, and AFK reconnect guards.
- [Ruffle](https://ruffle.rs/) and [mugetsu](https://github.com/mugetsu-aqw/mugetsu) / [skua-mugetsu](https://github.com/retr0gr4d3/skua-mugetsu): Native Rust/Metal Flash runtime powering `libaqms_player.a`.
- Wstratos & Nguyen Gia Bao: AQMS iOS architecture (`aarch64-apple-ios` + Metal), in-process FFI bridge, non-JIT JavaScriptCore and `.gbot` engines, Roslyn AST transpiler, SKADI Assistant, and full-system verification.

### Copyright, License and Disclaimer

| Component | Ownership / Upstream Project | License |
| --- | --- | --- |
| SKADI Assistant (`skadi-ios/`) | © 2026 Wstratos & Nguyen Gia Bao. All rights reserved. ([WStratos1101/SKADI](https://github.com/WStratos1101/SKADI)) | Proprietary, All Rights Reserved ([LICENSE-SKADI](LICENSE-SKADI)) |
| AQMS Host, JS/`.gbot` Engines & Roslyn Transpiler | `WStratos1101/MacSkua`, `auqw/skua`, `ArrowDev123/Skua`, `VibeSkua`, `Bonxie`, `Arglax/MVS`, iOS port by Wstratos & Nguyen Gia Bao | MIT ([LICENSE](LICENSE)) |
| `rust-core/` (`libaqms_player.a`) | [Ruffle](https://github.com/ruffle-rs/ruffle) & [skua-mugetsu](https://github.com/retr0gr4d3/skua-mugetsu) | MIT/Apache-2.0 & GPL-3.0 |

Wstratos & Nguyen Gia Bao claim no copyright over upstream open-source codebases. All game assets, data, and intellectual property belong to Artix Entertainment, LLC.

For personal and educational use only. Using automation software may violate the game's Terms of Service, and you assume all responsibility for any account risk. This software is provided *"as is"*, without warranty of any kind.
