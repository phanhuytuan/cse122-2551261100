# Bài 18: Bài viết “Bông điên điển” & Danh sách ẩm thực 2 cột

## Giới thiệu bài tập

Bài thực hành số 18 học phần **Nền tảng Phát triển Web (CSE122)** — thiết kế trang bài viết ẩm thực **“Bông điên điển – Món ngon mùa nước nổi”** với bố cục 2 cột tỷ lệ `2fr : 1fr`, hiệu ứng chữ cái đầu rơi (**Drop Cap**) áp dụng cho đoạn văn đầu tiên và hộp chuyên đề `<aside>` **“Hương vị miền Nam”** chia danh sách 7 đặc sản thành 2 cột.

## Minh họa giao diện

![Giao diện Bài 18 – Bông điên điển & Danh sách ẩm thực 2 cột](images/preview.png)

## Công nghệ sử dụng

- **HTML5:** Cấu trúc trang với `main`, `h1` (`span` cho tiêu đề phụ), `p`, `img`, `aside`, `h2`, `ul`, `li`.
- **CSS3:**
  - Khai báo hệ thống biến màu bằng `:root`.
  - Tiêu đề 2 dòng với `h1` (`30px`, `#e65100`) và `h1 span` (`display: block; font-size: 0.6em; font-weight: 400`).
  - Bố cục bài viết 2 cột bằng CSS Grid (`grid-template-columns: 2fr 1fr; gap: 24px`) trên `.cot-bai`.
  - Hiệu ứng **Drop Cap** đoạn đầu tiên `.cot-bai p:first-of-type::first-letter` (`3rem`, `#e65100`, `float: left`).
  - Hộp `<aside class="huong-vi">` viền `2px solid #2e7d32`, nền `#f4fbf4`, chia danh sách `<ul>` thành 2 cột bằng `columns: 2` (`break-inside: avoid`).
  - Hỗ trợ giao diện Responsive (`@media (max-width: 680px)` chuyển về 1 cột) và chế độ tối `@media (prefers-color-scheme: dark)`.

## Cấu trúc thư mục

```text
ex18/
├── index.html          # Cấu trúc bài viết ẩm thực và hộp đặc sản miền Nam
├── css/
│   └── style.css       # Định kiểu CSS Grid 2 cột, Drop Cap, Responsive & Dark Mode
├── images/
│   ├── Diendien.jpg    # Ảnh minh họa món bông điên điển
│   └── preview.png     # Ảnh chụp minh họa giao diện
├── .gitignore          # Loại trừ tệp tạm và cấu hình không cần thiết
└── README.md           # Tài liệu hướng dẫn bài tập
```

## Cài đặt & Cách sử dụng

1. Clone repository về máy (nếu chưa có):
   ```bash
   git clone https://github.com/phanhuytuan/cse122-2551261100.git
   ```
2. Mở thư mục `ex18` trong **Visual Studio Code**.
3. Cài tiện ích **Live Server** (tác giả *Ritwick Dey*) từ mục **Extensions** (`Ctrl + Shift + X`).
4. Mở `index.html`, nhấn chuột phải chọn **Open with Live Server** (hoặc nhấn **Go Live**).
5. Thu gọn cửa sổ trình duyệt xuống `<= 680px` để kiểm tra bố cục bài viết và danh sách chuyển sang 1 cột.

## Tác giả & Liên hệ

- **Sinh viên:** Phan Huy Tuan
- **Mã sinh viên:** `2551261100`
- **GitHub:** [https://github.com/phanhuytuan](https://github.com/phanhuytuan)
- **Repository:** [cse122-2551261100](https://github.com/phanhuytuan/cse122-2551261100)
