<!--
  copyright: © 2026 Wstratos & Nguyen Gia Bao. All rights reserved.
  rights_holder: Wstratos & Nguyen Gia Bao
  scope: AQMS SideStore & AltStore One-Tap Update Guide
-->

# Hướng dẫn cài đặt & cập nhật AQMS 1 chạm qua SideStore / AltStore

[English version below](#english)

Bằng cách thêm **AQMS Source** vào **SideStore** (hoặc **AltStore**), bạn chỉ cần cài đặt ban đầu 1 lần duy nhất. Từ các bản cập nhật sau, bạn mở SideStore ngay trên iPhone/iPad và bấm **Update** như App Store mà không cần cắm cáp hay mở Sideloadly trên máy tính nữa.

### Đường dẫn AQMS Source (Copy nguyên dòng)

```text
https://raw.githubusercontent.com/WStratos1101/AQMS/main/altstore-source.json
```

---

## Cách 1: Dùng SideStore (Khuyên dùng, không cần máy tính khi cập nhật hoặc gia hạn 7 ngày)

### Bước 1: Chuẩn bị 1 lần duy nhất trên Mac / Windows

1. Cài **AltServer** (trên Mac dùng `AltServer.app`) và mở chạy trên thanh menu.
2. Tải tệp `SideStore.ipa` mới nhất từ trang chính thức: `https://github.com/SideStore/SideStore/releases/latest`
3. Tải công cụ tạo file ghép nối thiết bị `idevice_pair` (hoặc `JitterbugPair`) từ: `https://sidestore.io/#get-started`
4. Kết nối iPhone/iPad với máy tính bằng cáp USB, mở khóa màn hình và bấm **Trust** nếu iOS hỏi.

### Bước 2: Cài SideStore vào iPhone/iPad

1. Trên máy tính, giữ phím **Option** (macOS) hoặc **Shift** (Windows) rồi bấm vào biểu tượng **AltServer** trên thanh menu.
2. Chọn **Sideload .ipa...** -> chọn iPhone/iPad của bạn -> chọn tệp `SideStore.ipa` vừa tải.
3. Nhập Apple ID cá nhân để cài đặt.
4. Trên iPhone/iPad, vào **Settings** -> **General** -> **VPN & Device Management** -> chọn Apple ID của bạn -> bấm **Trust**.
5. Vào **Settings** -> **Privacy & Security** -> **Developer Mode** -> bật **ON** và khởi động lại máy (chỉ cần làm 1 lần duy nhất trên iOS 16+).

### Bước 3: Cấp file Pairing và VPN cục bộ cho SideStore

1. Khi iPhone vẫn đang cắm cáp vào máy tính, chạy `idevice_pair` (hoặc `JitterbugPair`) để xuất tệp `.mobiledevicepairing`.
2. Gửi tệp `.mobiledevicepairing` đó sang iPhone (qua AirDrop hoặc iCloud Drive) và lưu vào ứng dụng **Files**.
3. Lên App Store trên iPhone, cài ứng dụng **StosVPN** (ứng dụng VPN cục bộ miễn phí dành riêng cho SideStore; không gửi lưu lượng ra ngoài).
4. Mở **StosVPN** và bấm **Connect** (giữ kết nối VPN cục bộ này mỗi khi bạn mở SideStore để cài mới, update hoặc gia hạn).
5. Mở **SideStore** trên iPhone -> chọn tệp `.mobiledevicepairing` vừa lưu -> đăng nhập cùng Apple ID ở mục **Settings** của SideStore.
6. Vào tab **My Apps** trong SideStore -> bấm nút **7 DAYS** bên cạnh chính ứng dụng SideStore để làm mới lần đầu (từ lúc này bạn có thể rút cáp và không cần máy tính nữa).

### Bước 4: Thêm AQMS Source và cài đặt / cập nhật 1 chạm

1. Sao chép đường dẫn AQMS Source ở đầu trang:
   `https://raw.githubusercontent.com/WStratos1101/AQMS/main/altstore-source.json`
2. Mở **SideStore** (đảm bảo **StosVPN** đang bật).
3. Vào tab **Sources** -> bấm dấu **`+`** ở góc trên bên phải -> dán đường dẫn vào -> bấm **Add Source**.
4. Mở mục **AQMS Source** vừa thêm -> bấm **FREE** (nếu cài mới) hoặc **UPDATE** (nếu máy đã cài AQMS cùng Bundle ID `com.wstratos.aqms`).
5. Nếu bạn đang cài bản cũ từ Sideloadly và bị báo xung đột chữ ký, hãy đăng nhập lại sau khi gỡ bản Sideloadly rồi cài lại từ SideStore 1 lần duy nhất; từ các lần sau bấm **UPDATE** sẽ tự cài đè và giữ nguyên toàn bộ dữ liệu.

### Bước 5: Cập nhật các bản AQMS mới về sau

- **Cập nhật Quest / Script mới:** Không cần đụng vào SideStore. Mở AQMS -> `MENU` -> `Scripts` -> `JS` -> bấm nút làm mới ở góc phải ô tìm kiếm.
- **Cập nhật phiên bản AQMS mới (`v1.0.3`, ...):** Bật **StosVPN** -> mở **SideStore** -> vào tab **My Apps** -> bấm **UPDATE** bên cạnh AQMS.

---

## Cách 2: Dùng AltStore Classic (Nếu bạn đã cài sẵn AltStore)

1. Mở **AltServer** trên máy tính (cùng mạng Wi-Fi hoặc cắm cáp USB với iPhone/iPad).
2. Trên iPhone/iPad, mở ứng dụng **AltStore**.
3. Vào tab **Sources** -> bấm dấu **`+`** -> dán đường dẫn:
   `https://raw.githubusercontent.com/WStratos1101/AQMS/main/altstore-source.json`
4. Chọn **Add Source** -> mở **AQMS Source** -> bấm **FREE** hoặc **UPDATE**.

---

## Câu hỏi thường gặp

- **Vì sao vẫn phải bật Developer Mode?**
  Từ iOS 16 trở đi, Apple khóa cứng ở cấp hệ điều hành: mọi ứng dụng ký bằng Apple ID cá nhân (Sideloadly, AltStore, SideStore) đều bắt buộc bật `Developer Mode` để khởi chạy. Bạn chỉ cần bật 1 lần duy nhất, không làm hao pin và không cần tắt mở lại.
- **Có bị mất tài khoản hoặc cấu hình khi bấm UPDATE trong SideStore không?**
  Không. Miễn là AQMS được cài từ cùng SideStore/AltStore với cùng Apple ID (`com.wstratos.aqms`), thao tác **UPDATE** sẽ cài đè sạch và giữ nguyên Keychain, Loadouts, cấu hình và kịch bản cá nhân.

---
---

<a id="english"></a>
# Step-by-Step Guide: One-Tap AQMS Updates via SideStore / AltStore

By adding the **AQMS Source** to **SideStore** (or **AltStore**), you only need to set up sideloading once. For every future release, you can tap **Update** directly on your iPhone or iPad without plugging into a computer or re-running Sideloadly.

### AQMS Source URL (Copy Exact Line)

```text
https://raw.githubusercontent.com/WStratos1101/AQMS/main/altstore-source.json
```

---

## Option 1: SideStore (Recommended, PC-Free Updates and 7-Day Refreshes)

### Step 1: One-Time Computer Preparation

1. Install and launch **AltServer** on your Mac or Windows PC.
2. Download the latest `SideStore.ipa` from `https://github.com/SideStore/SideStore/releases/latest`.
3. Download `idevice_pair` (or `JitterbugPair`) from `https://sidestore.io/#get-started`.
4. Connect your iPhone/iPad via USB, unlock it, and tap **Trust** if prompted.

### Step 2: Install SideStore on Your Device

1. Hold **Option** (macOS) or **Shift** (Windows) and click the **AltServer** icon in the menu bar / system tray.
2. Choose **Sideload .ipa...** -> pick your device -> select `SideStore.ipa`.
3. Sign in with your personal Apple ID to install.
4. On your device, open **Settings** -> **General** -> **VPN & Device Management** -> select your Apple ID -> tap **Trust**.
5. Open **Settings** -> **Privacy & Security** -> **Developer Mode** -> toggle **ON** and reboot (one-time requirement on iOS 16+).

### Step 3: Import Pairing File and Enable Local VPN

1. While connected via USB, run `idevice_pair` (or `JitterbugPair`) to generate a `.mobiledevicepairing` file.
2. Transfer the `.mobiledevicepairing` file to your iPhone/iPad (AirDrop or iCloud Drive) and save it in the **Files** app.
3. Install **StosVPN** from the iOS App Store (local loopback VPN used solely by SideStore; no external traffic is routed).
4. Open **StosVPN** and tap **Connect** whenever installing, updating, or refreshing apps inside SideStore.
5. Open **SideStore** -> select your `.mobiledevicepairing` file -> sign in with the same Apple ID in SideStore **Settings**.
6. Go to **My Apps** and tap **7 DAYS** next to SideStore to complete the initial refresh. You can now disconnect from the computer permanently.

### Step 4: Add the AQMS Source and Install / Update

1. Copy the AQMS Source URL:
   `https://raw.githubusercontent.com/WStratos1101/AQMS/main/altstore-source.json`
2. Open **SideStore** (with **StosVPN** connected).
3. Go to **Sources** -> tap **`+`** in the top-right corner -> paste the URL -> tap **Add Source**.
4. Open **AQMS Source** -> tap **FREE** (new install) or **UPDATE**.
5. If switching from an older Sideloadly install and iOS reports a signature mismatch, remove the Sideloadly copy once and install AQMS cleanly from SideStore. All subsequent updates will overwrite in place and preserve your data.

### Step 5: Future Updates

- **New Quests / Scripts:** No sideloading needed. Open AQMS -> `MENU` -> `Scripts` -> `JS` -> tap the refresh icon next to the search bar.
- **New AQMS Releases (`v1.0.3`, ...):** Connect **StosVPN** -> open **SideStore** -> **My Apps** -> tap **UPDATE** next to AQMS.

---

## Option 2: AltStore Classic

1. Launch **AltServer** on your Mac or PC on the same Wi-Fi network (or via USB).
2. Open **AltStore** on your iPhone/iPad.
3. Go to **Sources** -> tap **`+`** -> paste:
   `https://raw.githubusercontent.com/WStratos1101/AQMS/main/altstore-source.json`
4. Tap **Add Source** -> open **AQMS Source** -> tap **FREE** or **UPDATE**.
