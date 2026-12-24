# Bài 25: Trang du lịch với Navbar & Grid (Bootstrap 5)

## Giới thiệu bài tập

Bài thực hành số 25 học phần **Nền tảng Phát triển Web (CSE122)** — thiết kế trang chủ du lịch **CSE.TLU Travel** đáp ứng đa thiết bị bằng **Bootstrap 5.3**, bao gồm thanh điều hướng thu gọn (Responsive Navbar), khối mở đầu (Hero Banner), danh sách 3 địa danh nổi bật (`Vịnh Hạ Long`, `Thác Bản Giốc`, `Đỉnh Fansipan`) trên hệ thống lưới 12 cột và chân trang (Footer).

## Minh họa giao diện

![Giao diện Bài 25 – CSE.TLU Travel (Bootstrap 5)](images/preview.png)

## Công nghệ sử dụng

- **HTML5:** Cấu trúc trang ngữ nghĩa (`nav`, `main`, `section`, `footer`), tối ưu `loading="lazy" decoding="async"` và `aria-label` cho từng nút địa danh.
- **Bootstrap 5.3 (CDN):**
  - Thanh điều hướng `.navbar.navbar-expand-lg.navbar-dark.bg-primary` gồm 3 mục (`Trang chủ`, `Điểm đến`, `Liên hệ`) kèm nút `.navbar-toggler` trên màn hình nhỏ.
  - Khối Hero Banner `.p-4.mb-4.bg-white.rounded-3.shadow-sm` với tiêu đề `h1.display-6.fw-bold`.
  - Hệ thống lưới 12 cột `.row.g-4` chia 3 cột `.col-md-4` chứa `.card.h-100.shadow-sm` (`Vịnh Hạ Long`, `Thác Bản Giốc`, `Đỉnh Fansipan`).
- **CSS3 (`css/style.css`):** Tùy chỉnh chiều cao ảnh thẻ (`180px`, `160px` trên di động), cuộn mượt `scroll-behavior: smooth` cho liên kết neo, hiệu ứng đổ bóng & viền `:hover`, chuyển động mượt `.nav-link`, `:focus-visible`, `@media print` và `prefers-reduced-motion`.

## Cấu trúc thư mục

```text
ex25/
├── index.html               # Cấu trúc trang du lịch sử dụng Bootstrap 5.3
├── css/
│   └── style.css            # CSS bổ sung tùy chỉnh ảnh thẻ, hover, cuộn mượt & in ấn
├── images/
│   ├── 1-vinh-ha-long.jpg   # Ảnh địa danh Vịnh Hạ Long
│   ├── 3-thac-ban-gioc.jpg  # Ảnh địa danh Thác Bản Giốc
│   ├── 4-fansipan.jpg       # Ảnh địa danh Đỉnh Fansipan
│   └── preview.png          # Ảnh chụp minh họa giao diện
├── .gitignore               # Loại trừ tệp tạm và cấu hình không cần thiết
└── README.md                # Tài liệu hướng dẫn bài tập
```

## Cài đặt & Cách sử dụng

1. Đảm bảo thiết bị có **kết nối Internet** để tải thư viện **Bootstrap 5.3** từ CDN.
2. Clone repository về máy (nếu chưa có):
   ```bash
   git clone https://github.com/phanhuytuan/cse122-2551261100.git
   ```
3. Mở thư mục `ex25` trong **Visual Studio Code**.
4. Cài tiện ích **Live Server** (tác giả *Ritwick Dey*) từ mục **Extensions** (`Ctrl + Shift + X`).
5. Mở `index.html`, nhấn chuột phải chọn **Open with Live Server** (hoặc nhấn **Go Live**).

## Tác giả & Liên hệ

- **Sinh viên:** Phan Huy Tuan
- **Mã sinh viên:** `2551261100`
- **GitHub:** [https://github.com/phanhuytuan](https://github.com/phanhuytuan)
- **Repository:** [cse122-2551261100](https://github.com/phanhuytuan/cse122-2551261100)
