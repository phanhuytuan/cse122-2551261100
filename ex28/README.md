# Bài 28: Trình chiếu ảnh Carousel & Tabs (Bootstrap 6)

## Giới thiệu bài tập

Bài thực hành số 28 học phần **Nền tảng Phát triển Web (CSE122)** — xây dựng trang **Khám phá điểm đến** sử dụng **Bootstrap 6.0.0-alpha.2**, kết hợp trình chiếu ảnh tự chạy **Carousel Overlay** cho 3 danh thắng Việt Nam (`Vịnh Hạ Long`, `Hang Sơn Đoòng`, `Thác Bản Giốc`) cùng thanh chuyển đổi 3 tab (**Nav Pills**: `Giới thiệu`, `Lịch trình`, `Chi phí`).

## Công nghệ & Kỹ thuật sử dụng

- **HTML5 & Khả năng truy cập (Accessibility):**
  - Cấu trúc ngữ nghĩa rõ ràng (`main`, `section`, `h1`, `h2.h5`, `ul[role="tablist"]`, `role="tab"`, `role="tabpanel"`).
  - Bổ sung đầy đủ thuộc tính `width="402" height="201"` và `decoding="async"` (cùng `loading="lazy"` cho các slide phụ) để tránh dịch chuyển bố cục (CLS) và tối ưu tốc độ tải ảnh.
  - Liên kết đầy đủ `aria-controls`, `aria-labelledby`, `aria-selected`, `aria-label` cho hệ thống Tab và các nút điều khiển Carousel.
- **Bootstrap 6.0.0-alpha.2 (CDN):**
  - Trình chiếu ảnh `.carousel.carousel-overlay.slide` với `data-bs-autoplay="true"`, bộ điều khiển `.carousel-overlay-controls` (nút Trước / Tiếp và chỉ báo `.carousel-indicators`).
  - Thanh chuyển tab `.nav.nav-pills` kết hợp `.tab-content` và hiệu ứng chuyển tab mượt `.tab-pane.fade`.
- **CSS3 (`css/style.css`):**
  - Khai báo biến CSS trong `:root` cho kích thước khung, chiều cao ảnh và bảng màu Dark Mode.
  - Chuẩn hóa tỷ lệ ảnh với `object-fit: cover` (`360px` trên desktop, `240px` trên màn hình `<= 600px`), làm mờ nhẹ nền chú thích bằng `backdrop-filter: blur(4px)`.
  - Hỗ trợ điều hướng bàn phím `:focus-visible`, giảm chuyển động `@media (prefers-reduced-motion: reduce)` và chế độ tối `@media (prefers-color-scheme: dark)`.

## Cấu trúc thư mục

```text
ex28/
├── index.html                  # Cấu trúc Carousel Overlay & 3 Tab thông tin (Bootstrap 6)
├── css/
│   └── style.css               # Biến CSS, Responsive, Focus, Reduced Motion & Dark Mode
├── images/
│   ├── 1-vinh-ha-long.jpg      # Ảnh Vịnh Hạ Long (402x201)
│   ├── 2-son-doong.jpg         # Ảnh Hang Sơn Đoòng (402x201)
│   └── 3-thac-ban-gioc.jpg     # Ảnh Thác Bản Giốc (402x201)
├── .gitignore                  # Loại trừ tệp tạm và cấu hình không cần thiết
└── README.md                   # Tài liệu hướng dẫn bài tập
```

## Cài đặt & Cách sử dụng

1. Đảm bảo thiết bị có **kết nối Internet** để tải **Bootstrap 6.0.0-alpha.2** từ CDN.
2. Clone repository về máy (nếu chưa có):
   ```bash
   git clone https://github.com/phanhuytuan/cse122-2551261100.git
   ```
3. Mở thư mục `ex28` trong **Visual Studio Code**.
4. Cài đặt tiện ích **Live Server** (tác giả *Ritwick Dey*) từ mục **Extensions** (`Ctrl + Shift + X`).
5. Mở tệp `index.html`, nhấn chuột phải chọn **Open with Live Server** (hoặc nhấn **Go Live**).
6. Trải nghiệm bấm nút chuyển slide / chấm chỉ báo trên Carousel và chuyển đổi qua lại giữa 3 tab **Giới thiệu**, **Lịch trình**, **Chi phí**.

## Tác giả & Liên hệ

- **Sinh viên:** Phan Huy Tuan
- **Mã sinh viên:** `2551261100`
- **GitHub:** [https://github.com/phanhuytuan](https://github.com/phanhuytuan)
- **Repository:** [cse122-2551261100](https://github.com/phanhuytuan/cse122-2551261100)
