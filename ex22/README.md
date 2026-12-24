# Bài 22: Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS

## Giới thiệu bài tập

Bài thực hành số 22 học phần **Nền tảng Phát triển Web (CSE122)** — minh họa kỹ thuật **Dark / Light Theme** hiện đại bằng biến CSS (`--nen`, `--chu`, `--the`, `--vien`, `--nhan`) trong `:root` và `body.toi`, kết hợp nút gạt `.cong-gat` (`64px × 32px`) điều khiển bằng JavaScript cùng hiệu ứng chuyển màu mượt `transition` và lưu trạng thái vào `localStorage`.

## Minh họa giao diện

![Giao diện Bài 22 – Chuyển đổi chế độ Sáng / Tối](images/preview.png)

## Công nghệ sử dụng

- **HTML5:** Cấu trúc ngữ nghĩa (`header.thanh-dau`, `button.cong-gat[role="switch"]`, `main`, `article`, `footer`, `<script defer>`).
- **CSS3:** Hệ thống 5 biến màu (`--nen`, `--chu`, `--the`, `--vien`, `--nhan` ở `:root` và `body.toi`), hiệu ứng `transition` mượt, Responsive `480px`, hỗ trợ `prefers-reduced-motion` và `@media print` tự động chuyển về nền sáng độ tương phản cao khi in.
- **JavaScript (ES6+):** Thêm/bỏ class `.toi` trên `<body>`, đồng bộ `data-theme`, `aria-checked`, `title` gợi ý động trên nút gạt, dòng trạng thái giao diện và lưu tùy chọn chế độ vào `localStorage`.

## Cấu trúc thư mục

```text
ex22/
├── index.html          # Cấu trúc trang và nút gạt chuyển chế độ Sáng / Tối
├── css/
│   └── style.css       # Hệ thống biến CSS Sáng/Tối, hiệu ứng nút gạt & Responsive
├── js/
│   └── script.js       # Xử lý bật/tắt giao diện tối và lưu vào localStorage
├── images/
│   └── preview.png     # Ảnh chụp minh họa giao diện
├── .gitignore          # Loại trừ tệp tạm và cấu hình không cần thiết
└── README.md           # Tài liệu hướng dẫn bài tập
```

## Cài đặt & Cách sử dụng

1. Clone repository về máy (nếu chưa có):
   ```bash
   git clone https://github.com/phanhuytuan/cse122-2551261100.git
   ```
2. Mở thư mục `ex22` trong **Visual Studio Code**.
3. Cài tiện ích **Live Server** (tác giả *Ritwick Dey*) từ mục **Extensions** (`Ctrl + Shift + X`).
4. Mở `index.html`, nhấn chuột phải chọn **Open with Live Server** (hoặc nhấn **Go Live**).
5. Nhấn nút gạt ở góc trên để chuyển đổi giữa chế độ Sáng và Tối, sau đó tải lại trang để kiểm tra tính năng ghi nhớ bằng `localStorage`.

## Tác giả & Liên hệ

- **Sinh viên:** Phan Huy Tuan
- **Mã sinh viên:** `2551261100`
- **GitHub:** [https://github.com/phanhuytuan](https://github.com/phanhuytuan)
- **Repository:** [cse122-2551261100](https://github.com/phanhuytuan/cse122-2551261100)
