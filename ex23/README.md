# Bài 23: Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom

## Giới thiệu bài tập

Bài thực hành số 23 học phần **Nền tảng Phát triển Web (CSE122)** — xây dựng **Thư viện ảnh — Hiệu ứng Hover** gồm 6 danh thắng Việt Nam (`Vịnh Hạ Long`, `Hang Sơn Đoòng`, `Thác Bản Giốc`, `Fansipan`, `Đồng bằng sông Cửu Long`, `Động Phong Nha`) trên lưới 3 cột, cắt tràn khung bằng `overflow: hidden`, phóng to mượt mà khi rê chuột (`.o-anh:hover img { transform: scale(1.12); }`) và lớp phủ tên địa danh `.lop-phu` bằng `position: absolute` kết hợp `linear-gradient`.

## Minh họa giao diện

![Giao diện Bài 23 – Thư viện ảnh nghệ thuật Hover Zoom](images/preview.png)

## Công nghệ sử dụng

- **HTML5:** Cấu trúc ngữ nghĩa (`header`, `main[aria-labelledby]`, `figure.o-anh`, `figcaption.lop-phu`), tối ưu `loading="lazy" decoding="async"` và hỗ trợ `tabindex="0"` để tương tác bằng bàn phím.
- **CSS3:** CSS Grid 3 cột (`repeat(3, 1fr)`), `object-fit: cover`, hiệu ứng phóng to `transform: scale(1.12)` (`will-change: transform`, `cursor: zoom-in`, `isolation: isolate`), lớp phủ `linear-gradient`, Responsive (`960px` / `768px` / `480px`), `@media print`, `prefers-reduced-motion` và Dark Mode.

## Cấu trúc thư mục

```text
ex23/
├── index.html                    # Cấu trúc lưới 6 danh thắng Việt Nam
├── css/
│   └── style.css                 # Định kiểu Grid 3 cột, Hover Zoom, lớp phủ & Dark Mode
├── images/
│   ├── 1-vinh-ha-long.jpg        # Ảnh Vịnh Hạ Long
│   ├── 2-son-doong.jpg           # Ảnh Hang Sơn Đoòng
│   ├── 3-thac-ban-gioc.jpg       # Ảnh Thác Bản Giốc
│   ├── 4-fansipan.jpg            # Ảnh Đỉnh Fansipan
│   ├── 5-mekong.jpg              # Ảnh Đồng bằng sông Cửu Long
│   ├── 6-phong-nha.jpg           # Ảnh Động Phong Nha
│   └── preview.png               # Ảnh chụp minh họa giao diện
├── .gitignore                    # Loại trừ tệp tạm và cấu hình không cần thiết
└── README.md                     # Tài liệu hướng dẫn bài tập
```

## Cài đặt & Cách sử dụng

1. Clone repository về máy (nếu chưa có):
   ```bash
   git clone https://github.com/phanhuytuan/cse122-2551261100.git
   ```
2. Mở thư mục `ex23` trong **Visual Studio Code**.
3. Cài tiện ích **Live Server** (tác giả *Ritwick Dey*) từ mục **Extensions** (`Ctrl + Shift + X`).
4. Mở `index.html`, nhấn chuột phải chọn **Open with Live Server** (hoặc nhấn **Go Live**).
5. Rê chuột (hoặc nhấn phím `Tab`) qua từng khung ảnh để xem hiệu ứng phóng to và hiển thị lớp phủ tên địa danh.

## Tác giả & Liên hệ

- **Sinh viên:** Phan Huy Tuan
- **Mã sinh viên:** `2551261100`
- **GitHub:** [https://github.com/phanhuytuan](https://github.com/phanhuytuan)
- **Repository:** [cse122-2551261100](https://github.com/phanhuytuan/cse122-2551261100)
