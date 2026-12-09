# Tổng Hợp Kiếm Pháp 3D

Game chiến đấu kiếm pháp 3D chạy trên trình duyệt (three.js), tối ưu cho điện thoại xoay ngang và máy tính. Đã gói sẵn three.js trong `lib/` nên chạy được không cần Internet (trừ AI boss và chế độ `?debug`).

## Tải và chơi

| Cách chơi | Dành cho | Liên kết |
|---|---|---|
| **Tải APK** | Điện thoại Android | [Tải bản mới nhất](https://github.com/toilalode/tutaohtml/releases/latest/download/TongHopKiemPhap.apk) |
| **Chơi trên web** | Mọi thiết bị có trình duyệt | https://toilalode.github.io/tutaohtml |

### Cài APK trên Android

1. Mở liên kết **Tải APK** ở trên bằng điện thoại (hoặc vào trang [Releases](https://github.com/toilalode/tutaohtml/releases/latest) và chọn file `TongHopKiemPhap.apk`).
2. Mở file vừa tải. Nếu máy hỏi, cho phép cài ứng dụng từ nguồn này ("Cài ứng dụng không rõ nguồn gốc").
3. Bấm **Cài đặt**, rồi mở app **Tổng Hợp Kiếm Pháp**.

Ghi chú:
- Cần Android 7.0 trở lên. App tự xoay ngang và chạy toàn màn hình.
- APK là bản debug, tự động build lại sau mỗi lần cập nhật code trên nhánh `main`. Nếu Play Protect cảnh báo, chọn "Vẫn cài đặt".
- Game chạy offline trong app. Dữ liệu lưu nằm trong app, gỡ app là mất lưu.
- Muốn cập nhật, tải APK mới và cài đè lên bản cũ.

## Chạy game

**GitHub Pages:** https://toilalode.github.io/tutaohtml (thêm `?debug` vào cuối địa chỉ để bật Eruda, cần mạng).

**Localhost:**
```
pkg install nodejs
git clone https://github.com/toilalode/tutaohtml.git
cd tutaohtml
npm install
npm start PORT=8000
```
Lệnh phải chạy ngay trong thư mục gốc của repo (nơi có `index.html` và `lib/three.min.js`).

**Cài như app (không cần APK):** mở bằng Chrome, menu ⋮ → "Thêm vào màn hình chính". Nhớ bật "Xoay tự động" của điện thoại.

**Nếu màn hình đen:**
- Mở `index.html` trong thư mục có `lib/three.min.js`, đừng tách file ra.
- Bật WebGL / tăng tốc phần cứng, thử Chrome mới nhất.
- Ctrl+Shift+R để xóa cache, xem Console (F12) để biết file nào lỗi 404.
- Trang sẽ hiện dòng chữ đỏ nếu thiếu `three.min.js`; lỗi script cũng hiện trong khung đỏ ở đầu màn hình.

## Build APK

APK do GitHub Actions tự build (`.github/workflows/android-apk.yml`) mỗi lần push lên `main` hoặc chạy tay ở tab Actions, rồi đăng lên [Releases](https://github.com/toilalode/tutaohtml/releases/tag/latest) với tên `TongHopKiemPhap.apk`.

Build thủ công trên máy (cần Node 18+, JDK 17, Android SDK 34, Gradle 8.7):
```
npm run build
gradle -p android assembleDebug
```
`npm run build` chép file web vào `android/app/src/main/assets/www` và tạo icon app. APK nằm ở `android/app/build/outputs/apk/debug/app-debug.apk`. Kiểm tra cú pháp JS bằng `npm run lint`.

## Điều khiển

| Thao tác | Máy tính | Điện thoại |
|---|---|---|
| Di chuyển | WASD | Joystick trái |
| Nhảy | Space | Nút ⤒ |
| Lướt (không hồi chiêu, tốn 8 thể lực) | Q | Nút Q |
| Đỡ đòn (giữ) | E | Nút E |
| M1 đánh thường | Chuột trái / Tab | Chạm màn hình (giữ yên = đánh liên tục) |
| M2 | Chuột phải / H | Nút M2 |
| Chọn kiếm pháp / kiếm / skin | 1 / 2 / 3 | Nút 1 / 2 / 3 |
| Chiêu | Z X C V B N M J F G H | Hàng nút dưới |
| Buff | R T Y U | Hàng nút dưới |
| Xoay camera | Kéo chuột, mũi tên | Kéo ngón nửa phải màn hình (360° cả ngang lẫn dọc) |
| Thu phóng | Con lăn, O / P | Chụm 2 ngón, nút ＋ － |
| Tâm (shift-lock) | Shift | Nút 🔒/🔓 |

- Đang thi triển chiêu thì không lướt, nhảy hay dùng chiêu khác được, quái cũng không đánh trúng bạn.
- Tự hồi máu 2 HP/giây sau 3 giây không bị đánh. Game tự lưu mỗi 2 giây.
- Nút `?` mở hướng dẫn chi tiết trong game.
  
## Map Test

Game khởi động vào map Test. Có 1 quái bù nhìn với ô sửa máu hiện tại/tối đa (nút Đặt, Đầy), thanh máu trên đầu quái, sát thương vừa gây hiện giữa màn hình trong 3,5 giây. Nút **Tấn công** cạnh nút Đầy bật cho quái đứng yên tại chỗ và đánh bạn.

Mọi chiêu đều là AOE (bán kính đánh tối thiểu 12).

## Cấu trúc file

Thứ tự thẻ `<script>` trong `index.html` quyết định file nào ghi đè hàm của file nào, đừng đổi thứ tự.

| File | Vai trò |
|---|---|
| `index.html`, `style.css`, `dungeon.css`, `fix.css`, `custom.css` | Khung giao diện (HUD, nút, popup) |
| `gl.js` | Thiết lập WebGL dự phòng, `?debug` tải Eruda |
| `skills.js`, `beasts.js` | Bảng chiêu và mô hình bốn thú Tứ Tượng |
| `chungyen.js`, `ptpre.js` | Bảng chiêu Chung Yên, phần chuẩn bị Phượng Tước |
| `rule.js` | Menu Quy Luật Kiếm Hồn (nạp trước `game.js`) |
| `game.js` | Lõi game: nhân vật, quái, chiêu, điều khiển, hướng dẫn |
| `hp.js`, `zoom.js`, `cutscene.js` | Hiển thị HP, thu phóng và Tâm, cắt cảnh |
| `dungeon.js`, `bossai.js` | Phó bản Chung Yên Hoàng Đế; AI boss (gọi API ngoài, không có mạng thì chọn chiêu ngẫu nhiên) |
| `taicuc.js`, `luongcuc.js` | Chiêu Thái Cực và Lưỡng Cực Vô Lượng |
| `chungyen-rtyu.js` | Buff R T Y U của Chung Yên |
| `phuongtuoc.js` | Phó bản Phượng Tước: map, boss, nhiệm vụ, skin, Thiên Tướng, Vạn Quái |
| `ptfix.js` | Nhất Vương Tài Quyết Lục, Nhất Vương Trấn Áp, phần đỏ của Kiếm Hồn, khóa chung R/Thiên Tướng |
| `ptskill.js` | Đệ Nhị, Tam, Ngũ, Chung Chương |
| `ptpalette.js` | Đổi màu chiêu theo skin |
| `nomain.js`, `fix.js` | Bỏ map chính (vào thẳng Test), vá hiển thị; nạp sau cùng |
| `resetsave.js` | Hỗ trợ xóa lưu |
| `sw.js`, `manifest.json` | Service worker và manifest để cài như app |
| `server.js`, `package.json` | Server localhost |
| `agents.md` | Quy tắc lập trình cho repo |
| `android/` | Dự án Android (WebView bọc game), package `com.tutaohtml.kiemphap` |
| `scripts/` | `sync-android-assets.js` (chép web vào app), `lint-js.js` (kiểm tra cú pháp) |
| `.github/workflows/` | `pages.yml` (đăng web), `android-apk.yml` (build và đăng APK) |

Khi thêm file `.js`/`.css` mới phải thêm vào danh sách `CORE` trong `sw.js` và tăng `V`. Bản APK tự lấy file mới khi build, không cần chỉnh gì thêm.

## Lưu game

Dùng localStorage, tự lưu mỗi 2 giây (kiếm, kiếm pháp, quy luật, kỷ lục; Phượng Tước lưu riêng ở `tm_pt_v1`). Xóa lưu: mở Console gõ `resetSave()`. `localhost:8000` và `IP-máy:8000` là hai bộ lưu riêng. Bản APK có bộ lưu riêng, không dùng chung với bản web.
