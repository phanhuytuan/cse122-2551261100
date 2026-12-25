# Bài 29: Bảng dữ liệu sinh viên & Phân trang (Bootstrap 6)

## Giới thiệu bài tập

Bài thực hành số 29 học phần **Nền tảng Phát triển Web (CSE122)** — xây dựng trang **Bảng kết quả học tập** gồm 5 sinh viên bằng **Bootstrap 6.0.0-alpha.2**, kết hợp huy hiệu trạng thái (`Đạt`, `Thi lại`), bảng cuộn ngang trên màn hình nhỏ (`table-responsive`) và thanh phân trang tương tác tách riêng mã JavaScript.

## Công nghệ & Kỹ thuật sử dụng

- **HTML5 & Khả năng truy cập (Accessibility):**
  - Cấu trúc ngữ nghĩa rõ ràng (`main`, `section[aria-labelledby]`, `h1.h4`, `table`, `caption.visually-hidden`, `th[scope="col"]`, `th[scope="row"]`, `nav[aria-label]`).
  - Đồng bộ các thuộc tính `aria-current="page"`, `aria-disabled` và `tabindex="-1"` cho thanh phân trang.
- **Bootstrap 6.0.0-alpha.2 (CDN):**
  - Bảng dữ liệu `.table.table-striped.table-hover.align-middle` bọc trong `.table-responsive`, tiêu đề bảng tối `thead[data-bs-theme="dark"]`.
  - Huy hiệu trạng thái `.badge.theme-primary`, `.badge.theme-success`, `.badge.theme-warning`.
  - Thanh phân trang `.pagination.justify-content-center`.
- **CSS3 (`css/style.css`):**
  - Khai báo biến CSS trong `:root`, căn thẳng chữ số mã sinh viên và điểm trung bình bằng `font-variant-numeric: tabular-nums`.
  - Hỗ trợ điều hướng bàn phím `:focus-visible`, Responsive (`<= 576px`) và chế độ tối `@media (prefers-color-scheme: dark)` đồng bộ cả nền thẻ, bảng và thanh phân trang.
- **JavaScript (`js/script.js`):**
  - Tách riêng khỏi HTML (`<script src="js/script.js" defer>`), dùng Event Delegation trên `#phanTrang` để chuyển trang, cập nhật trạng thái `.active` và tự động khóa nút **Trước** / **Sau** ở trang đầu và trang cuối.

## Cấu trúc thư mục

```text
ex29/
├── index.html          # Cấu trúc bảng kết quả học tập và thanh phân trang (Bootstrap 6)
├── css/
│   └── style.css       # Biến CSS, căn số liệu tabular-nums, Responsive & Dark Mode
├── js/
│   └── script.js       # Xử lý chuyển trang tương tác và đồng bộ thuộc tính ARIA
├── .gitignore          # Loại trừ tệp tạm và cấu hình không cần thiết
└── README.md           # Tài liệu hướng dẫn bài tập
```

## Cài đặt & Cách sử dụng

1. Đảm bảo thiết bị có **kết nối Internet** để tải **Bootstrap 6.0.0-alpha.2** từ CDN.
2. Clone repository về máy (nếu chưa có):
   ```bash
   git clone https://github.com/phanhuytuan/cse122-2551261100.git
   ```
3. Mở thư mục `ex29` trong **Visual Studio Code**.
4. Cài đặt tiện ích **Live Server** (tác giả *Ritwick Dey*) từ mục **Extensions** (`Ctrl + Shift + X`).
5. Mở tệp `index.html`, nhấn chuột phải chọn **Open with Live Server** (hoặc nhấn **Go Live**).
6. Bấm các nút số trang (`1`, `2`, `3`) hoặc **Trước** / **Sau** để kiểm tra trạng thái phân trang.

## Tác giả & Liên hệ

- **Sinh viên:** Phan Huy Tuan
- **Mã sinh viên:** `2551261100`
- **GitHub:** [https://github.com/phanhuytuan](https://github.com/phanhuytuan)
- **Repository:** [cse122-2551261100](https://github.com/phanhuytuan/cse122-2551261100)
