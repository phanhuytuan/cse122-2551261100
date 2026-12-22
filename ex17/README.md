# Bài 17: Kiểm tra dữ liệu biểu mẫu bằng JavaScript (Form Validation)

## Giới thiệu bài tập

Bài thực hành số 17 học phần **Nền tảng Phát triển Web (CSE122)** — xây dựng biểu mẫu **Đăng ký tài khoản** kèm cơ chế kiểm tra dữ liệu phía trình duyệt (**Client-side Validation**) theo thời gian thực khi người dùng nhập (`input` event) và khi bấm nút gửi (`submit` event), hiển thị phản hồi trực quan bằng viền xanh `#16a34a` (nền `#f0fdf4`) khi hợp lệ và viền đỏ `#dc2626` (nền `#fef2f2`) khi có lỗi.

## Minh họa giao diện

![Giao diện Bài 17 – Biểu mẫu Đăng ký và kiểm tra dữ liệu](images/preview.png)

## Công nghệ sử dụng

- **HTML5:** Biểu mẫu ngữ nghĩa (`main`, `form[novalidate]`, `header`, `label`, `input`, `aria-describedby`, `aria-live`, `<script defer>`).
- **CSS3:** Biến CSS (`:root`), tông nền kem cam `#fff7ed`, viền thẻ `#fed7aa`, trạng thái hợp lệ (`#16a34a` trên nền `#f0fdf4`) / lỗi (`#dc2626` trên nền `#fef2f2`), chế độ tối `prefers-color-scheme: dark` và Responsive cho màn hình nhỏ.
- **JavaScript (ES6+):**
  - Tổ chức cấu hình trường bằng mảng đối tượng kết hợp `forEach`, `map`, `every`.
  - Kiểm tra Họ và tên tối thiểu 2 ký tự.
  - Kiểm tra Email chuẩn bằng Biểu thức chính quy (`EMAIL_REGEX`) kèm phân loại lỗi chi tiết (rỗng, thiếu `@`, thiếu tên miền, sai định dạng).
  - Kiểm tra độ dài Mật khẩu (`>= 6` ký tự) và đối chiếu khớp chính xác với ô Xác nhận mật khẩu.

## Cấu trúc thư mục

```text
ex17/
├── index.html          # Cấu trúc biểu mẫu đăng ký tài khoản
├── css/
│   └── style.css       # Định kiểu giao diện, trạng thái hợp lệ/lỗi, Responsive & Dark Mode
├── js/
│   └── script.js       # Xử lý kiểm tra dữ liệu biểu mẫu theo thời gian thực
├── images/
│   └── preview.png     # Ảnh minh họa giao diện
├── .gitignore          # Loại trừ tệp tạm và cấu hình không cần thiết
└── README.md           # Tài liệu hướng dẫn bài tập
```

## Cài đặt & Cách sử dụng

1. Clone repository về máy (nếu chưa có):
   ```bash
   git clone https://github.com/phanhuytuan/cse122-2551261100.git
   ```
2. Mở thư mục `ex17` trong **Visual Studio Code**.
3. Cài tiện ích **Live Server** (tác giả *Ritwick Dey*) từ mục **Extensions** (`Ctrl + Shift + X`).
4. Mở `index.html`, nhấn chuột phải chọn **Open with Live Server** (hoặc nhấn **Go Live**).
5. Nhập thử thông tin vào các ô để kiểm tra phản hồi báo lỗi / hợp lệ theo thời gian thực.

## Tác giả & Liên hệ

- **Sinh viên:** Phan Huy Tuan
- **Mã sinh viên:** `2551261100`
- **GitHub:** [https://github.com/phanhuytuan](https://github.com/phanhuytuan)
- **Repository:** [cse122-2551261100](https://github.com/phanhuytuan/cse122-2551261100)
