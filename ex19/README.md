# Bài 19: Trang địa danh “Mũi Né – Huyền bí và quyến rũ”

## Giới thiệu bài tập

Bài thực hành số 19 học phần **Nền tảng Phát triển Web (CSE122)** — thiết kế trang giới thiệu địa danh **“Mũi Né – Huyền bí và quyến rũ”** với bố cục 2 cột ảnh trái – chữ phải (`300px 1fr`), tiêu đề vàng đồng đổ bóng kép (`text-shadow`), khung nội dung viền nét đứt màu cam (`2px dashed #e07b00`) và tô nổi bật từ khóa địa danh.

## Minh họa giao diện

![Giao diện Bài 19 – Mũi Né – Huyền bí và quyến rũ](images/preview.png)

## Công nghệ sử dụng

- **HTML5:** Cấu trúc trang với `main`, `section`, `h1`, `p`, `img`, `strong.dia-danh`.
- **CSS3:**
  - Khai báo hệ thống biến màu trong `:root`.
  - Bố cục 2 cột bằng CSS Grid (`grid-template-columns: 300px 1fr; gap: 24px`) trên `.bo-cuc-muine`.
  - Ảnh đồi cát bo góc `8px` kết hợp đổ bóng `box-shadow`.
  - Tiêu đề màu vàng đồng `#c9a227`, cỡ `28px`, đổ bóng kép nổi khối `text-shadow`.
  - Khung nội dung `.khung-noi-dung` viền nét đứt `2px dashed #e07b00`, bo góc `8px`, nền sáng và từ khóa nổi bật `.dia-danh` (`Phan Thiết`, `Hòn Rơm`).
  - Hỗ trợ giao diện Responsive (`@media (max-width: 720px)` xếp dọc 1 cột) và chế độ tối `@media (prefers-color-scheme: dark)`.

## Cấu trúc thư mục

```text
ex19/
├── index.html          # Cấu trúc trang giới thiệu địa danh Mũi Né
├── css/
│   └── style.css       # Định kiểu Grid 2 cột, viền nét đứt, text-shadow & Dark Mode
├── images/
│   ├── muine.jpg       # Ảnh minh họa đồi cát Mũi Né
│   └── preview.png     # Ảnh chụp minh họa giao diện
├── .gitignore          # Loại trừ tệp tạm và cấu hình không cần thiết
└── README.md           # Tài liệu hướng dẫn bài tập
```

## Cài đặt & Cách sử dụng

1. Clone repository về máy (nếu chưa có):
   ```bash
   git clone https://github.com/phanhuytuan/cse122-2551261100.git
   ```
2. Mở thư mục `ex19` trong **Visual Studio Code**.
3. Cài tiện ích **Live Server** (tác giả *Ritwick Dey*) từ mục **Extensions** (`Ctrl + Shift + X`).
4. Mở `index.html`, nhấn chuột phải chọn **Open with Live Server** (hoặc nhấn **Go Live**).
5. Thu gọn cửa sổ trình duyệt xuống `<= 720px` để kiểm tra bố cục tự động xếp dọc 1 cột.

## Tác giả & Liên hệ

- **Sinh viên:** Phan Huy Tuan
- **Mã sinh viên:** `2551261100`
- **GitHub:** [https://github.com/phanhuytuan](https://github.com/phanhuytuan)
- **Repository:** [cse122-2551261100](https://github.com/phanhuytuan/cse122-2551261100)
