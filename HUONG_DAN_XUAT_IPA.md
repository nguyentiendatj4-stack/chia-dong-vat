# Hướng Dẫn Xuất File `.ipa` Để Chơi Trên iPhone

Vì Apple yêu cầu **Xcode trên macOS** để biên dịch ra file `.ipa`, dự án đã được cấu hình sẵn **Capacitor iOS** + **GitHub Actions** để bạn có thể xuất file `.ipa` **hoàn toàn miễn phí ngay từ máy Windows mà không cần máy Mac**.

---

## Cách 1: Xuất file `.ipa` tự động (KHÔNG cần máy Mac — Khuyên dùng)

1. Tạo một repository mới trên [GitHub](https://github.com/new) (chọn **Public** để dùng GitHub Actions macOS miễn phí).
2. Mở terminal trong thư mục `d:\gamedvat` và đẩy mã nguồn lên GitHub:
   ```bash
   git init
   git add .
   git commit -m "Chia Dong Vat iOS"
   git branch -M main
   git remote add origin https://github.com/<TEN_TAI_KHOAN>/<TEN_REPO>.git
   git push -u origin main
   ```
3. Trên GitHub, mở tab **Actions** → chọn workflow **`Build iOS IPA (Chia Dong Vat)`** (tự động chạy ngay sau khi push, mất khoảng 3–4 phút).
4. Khi chạy xong (dấu tích xanh ✅), kéo xuống mục **Artifacts** và tải **`ChiaDongVat-iOS-IPA`** về → giải nén sẽ có file **`ChiaDongVat.ipa`**.
5. Cài **`ChiaDongVat.ipa`** lên iPhone bằng một trong các công cụ quen thuộc:
   - **Sideloadly** (trên Windows, cắm cáp iPhone và kéo thả file `.ipa` vào là cài xong ngay).
   - **AltStore** / **SideStore** / **TrollStore** / **ESign**.

---

## Cách 2: Tự build `.ipa` trên máy Mac (có Xcode)

Nếu bạn có máy Mac cài sẵn Node.js và Xcode:
```bash
npm install
npm run prepare:www
npx cap add ios
npx cap sync ios
npx cap open ios
```
Trong Xcode: chọn thiết bị iPhone của bạn → đăng nhập Apple ID ở mục **Signing & Capabilities** → bấm **Run (▶)** để cài thẳng vào iPhone, hoặc chọn **Product → Archive → Distribute App** để xuất file `.ipa`.

---

## Cách 3: Chơi ngay dạng App toàn màn hình trên iPhone (PWA, không cần cài `.ipa`)

Game đã được gắn sẵn `manifest.json`, icon app và tối ưu Safe Area tai thỏ/Dynamic Island cho iPhone:
1. Chạy server trên máy tính (cùng Wi-Fi với iPhone):
   ```bash
   python -m http.server 8080 --bind 0.0.0.0
   ```
2. Trên iPhone mở **Safari** → truy cập `http://<IP_MAY_TINH>:8080`.
3. Bấm nút **Chia sẻ (Share)** ở thanh dưới Safari → chọn **Thêm vào Màn hình chính (Add to Home Screen)**.
4. Biểu tượng **Chia Động Vật** sẽ xuất hiện trên màn hình chính iPhone và mở toàn màn hình như ứng dụng thật!
