# Bài 20: Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter

## Giới thiệu bài tập

Bài thực hành số 20 học phần **Nền tảng Phát triển Web (CSE122)** — xây dựng trang thử nghiệm hiệu ứng ảnh bằng **CSS3 Filter, Transform và SVG Filter** hiện đại với 13 nút hiệu ứng tương tác trực tiếp (`Gray`, `Xray`, `Invert`, `FlipH`, `FlipV`, `Glow`, `Shadow`, `Bold Shadow`, `DropShadow`, `Blur`, `Wave`, `Mask`, `Alpha`).

## Minh họa giao diện

![Giao diện Bài 20 – Phòng thí nghiệm hiệu ứng ảnh](images/preview.png)

## Công nghệ sử dụng

- **HTML5 & SVG:** Khung trưng bày `.khung-anh` chứa ảnh `#anh-hoa` và chữ nghệ thuật `.chu-nghe-thuat`, thanh điều khiển `#thanh-nut` gồm 13 nút gắn `data-effect`, cùng bộ lọc `<svg class="svg-loc"><filter id="song">` (`feTurbulence` + `feDisplacementMap`) tạo hiệu ứng gợn sóng Wave.
- **CSS3:**
  - Khai báo biến màu bằng `:root` với giao diện nền tối hiện đại.
  - Chữ nghệ thuật **“Special For You”** ánh kim chuyển sắc bằng `linear-gradient` và `background-clip: text`.
  - Đủ 13 lớp hiệu ứng `.hieu-ung-*` dùng `filter` (`grayscale`, `invert`, `drop-shadow`, `blur`, `opacity`, `brightness`, `sepia`, `saturate`, `hue-rotate`, `url(#song)`) và `transform` (`scaleX(-1)`, `scaleY(-1)`) với `transition` mượt, mặc định bật `Gray`.
  - Hỗ trợ giao diện Responsive (`@media (max-width: 600px)`) và chế độ tối `@media (prefers-color-scheme: dark)`.
- **JavaScript (ES6+):** Dùng Event Delegation trên `#thanh-nut` (`event.target.closest("button")`), cập nhật class `.active` màu xanh `#0d6efd` cho nút đang chọn và gán class `hieu-ung-${tenHieuUng}` lên `#anh-hoa`.

## Cấu trúc thư mục

```text
ex20/
├── index.html          # Cấu trúc khung trưng bày, 13 nút hiệu ứng và SVG Filter
├── css/
│   └── style.css       # Định kiểu 13 hiệu ứng CSS3 Filter/Transform & Responsive
├── js/
│   └── script.js       # Xử lý sự kiện click nút để đổi hiệu ứng ảnh
├── images/
│   ├── hoahong.gif     # Ảnh mẫu áp dụng hiệu ứng
│   └── preview.png     # Ảnh chụp minh họa giao diện
├── .gitignore          # Loại trừ tệp tạm và cấu hình không cần thiết
└── README.md           # Tài liệu hướng dẫn bài tập
```

## Cài đặt & Cách sử dụng

1. Clone repository về máy (nếu chưa có):
   ```bash
   git clone https://github.com/phanhuytuan/cse122-2551261100.git
   ```
2. Mở thư mục `ex20` trong **Visual Studio Code**.
3. Cài tiện ích **Live Server** (tác giả *Ritwick Dey*) từ mục **Extensions** (`Ctrl + Shift + X`).
4. Mở `index.html`, nhấn chuột phải chọn **Open with Live Server** (hoặc nhấn **Go Live**).
5. Nhấn vào từng nút hiệu ứng bên dưới khung ảnh để xem ảnh thay đổi trực tiếp.

## Tác giả & Liên hệ

- **Sinh viên:** Phan Huy Tuan
- **Mã sinh viên:** `2551261100`
- **GitHub:** [https://github.com/phanhuytuan](https://github.com/phanhuytuan)
- **Repository:** [cse122-2551261100](https://github.com/phanhuytuan/cse122-2551261100)
