# Bài 30: Bảng điều khiển quản trị Admin Dashboard (Bootstrap 6)

## Giới thiệu bài tập

Bài thực hành số 30 học phần **Nền tảng Phát triển Web (CSE122)** — xây dựng giao diện quản trị **CSE.TLU Admin** bằng **Bootstrap 6.0.0-alpha.2**, gồm thanh điều hướng bên (Sidebar cố định `230px`), tiêu đề điều khiển, 4 thẻ chỉ số KPI (`Sinh viên`, `Đã nộp`, `Chưa nộp`, `Điểm TB`) kèm thanh tiến độ (`progress`) và danh sách tiến độ theo từng chương học.

## Công nghệ & Kỹ thuật sử dụng

- **HTML5 & Khả năng truy cập (Accessibility):**
  - Cấu trúc ngữ nghĩa chuẩn (`aside`, `nav[aria-label]`, `main`, `header`, `h1.h3`, `section`, `article`, `h2`, `ul`, `li`).
  - Đầy đủ thuộc tính `role="progressbar"`, `aria-label`, `aria-valuenow`, `aria-valuemin`, `aria-valuemax` cho 4 thanh tiến độ và `aria-current="page"` trên mục menu đang chọn.
- **Bootstrap 6.0.0-alpha.2 (CDN):**
  - Bố cục quản trị `.container-fluid` + `.row.g-0.min-vh-100` chia Sidebar và vùng nội dung chính `.col`.
  - Lưới 4 thẻ KPI đáp ứng `.row.g-5` với `.md:col-3`, thanh tiến độ `.progress` / `.progress-bar.theme-*`.
  - Danh sách tiến độ theo chương dùng `.list-group.list-group-flush` kèm huy hiệu `.badge.theme-*`.
- **CSS3 (`css/style.css`):**
  - Khai báo biến CSS trong `:root` cho kích thước Sidebar, chiều cao thanh tiến độ và bảng màu Dark Mode.
  - Căn thẳng số liệu KPI với `font-variant-numeric: tabular-nums`, hiệu ứng hover nhẹ cho Sidebar và thẻ KPI.
  - Hỗ trợ điều hướng bàn phím `:focus-visible`, giảm chuyển động `@media (prefers-reduced-motion: reduce)`, Responsive (`<= 767px` Sidebar mở rộng `100%`) và chế độ tối `@media (prefers-color-scheme: dark)`.

## Cấu trúc thư mục

```text
ex30/
├── index.html          # Cấu trúc giao diện quản trị CSE.TLU Admin (Bootstrap 6)
├── css/
│   └── style.css       # Biến CSS, Sidebar Responsive, Hover, Focus & Dark Mode
├── .gitignore          # Loại trừ tệp tạm và cấu hình không cần thiết
└── README.md           # Tài liệu hướng dẫn bài tập
```

## Cài đặt & Cách sử dụng

1. Đảm bảo thiết bị có **kết nối Internet** để tải **Bootstrap 6.0.0-alpha.2** từ CDN.
2. Clone repository về máy (nếu chưa có):
   ```bash
   git clone https://github.com/phanhuytuan/cse122-2551261100.git
   ```
3. Mở thư mục `ex30` trong **Visual Studio Code**.
4. Cài đặt tiện ích **Live Server** (tác giả *Ritwick Dey*) từ mục **Extensions** (`Ctrl + Shift + X`).
5. Mở tệp `index.html`, nhấn chuột phải chọn **Open with Live Server** (hoặc nhấn **Go Live**).
6. Thay đổi độ rộng cửa sổ trình duyệt xuống `<= 767px` để kiểm tra Sidebar tự động chuyển lên phía trên (`width: 100%`) và 4 thẻ KPI xếp dọc gọn gàng.

## Tác giả & Liên hệ

- **Sinh viên:** Phan Huy Tuan
- **Mã sinh viên:** `2551261100`
- **GitHub:** [https://github.com/phanhuytuan](https://github.com/phanhuytuan)
- **Repository:** [cse122-2551261100](https://github.com/phanhuytuan/cse122-2551261100)
