# Bài 24: Bảng giá dịch vụ 3 gói chuyên nghiệp (Pricing Table)

## Giới thiệu bài tập

Bài thực hành số 24 học phần **Nền tảng Phát triển Web (CSE122)** — thiết kế **Bảng giá khóa học** 3 gói (`Starter` 0 đ, `Pro` 499 k/tháng kèm Bootstrap 6, `Team` 1.2 tr/tháng) hoàn toàn bằng CSS thuần (không dùng Bootstrap), nổi bật gói giữa `.plan.hot` bằng viền `#4f46e5`, `transform: translateY(-10px)` và đổ bóng `rgba(79, 70, 229, 0.22)`.

## Minh họa giao diện

![Giao diện Bài 24 – Bảng giá khóa học 3 gói](images/preview.png)

## Công nghệ sử dụng

- **HTML5:** Cấu trúc ngữ nghĩa (`header`, `main[aria-labelledby]`, `article.plan`, `ul.plan-features`), bổ sung `aria-label` chi tiết cho từng nút CTA.
- **CSS3 thuần:** Lưới 3 cột `repeat(3, 1fr)`, Flexbox dọc trong mỗi thẻ với `flex: 1` giữ 3 nút thẳng hàng ở đáy, căn thẳng chữ số giá bằng `font-variant-numeric: tabular-nums`, hiệu ứng `:hover` / `:active` / `:focus-visible`, Responsive (`960px` / `768px`), `@media print`, `prefers-reduced-motion` và Dark Mode.

## Cấu trúc thư mục

```text
ex24/
├── index.html          # Cấu trúc bảng giá 3 gói Starter, Pro và Team
├── css/
│   └── style.css       # Định kiểu CSS Grid 3 cột, Flexbox căn đáy, Responsive & Dark Mode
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
2. Mở thư mục `ex24` trong **Visual Studio Code**.
3. Cài tiện ích **Live Server** (tác giả *Ritwick Dey*) từ mục **Extensions** (`Ctrl + Shift + X`).
4. Mở `index.html`, nhấn chuột phải chọn **Open with Live Server** (hoặc nhấn **Go Live**).
5. Thay đổi độ rộng cửa sổ trình duyệt để kiểm tra giao diện Responsive ở mốc `960px` và `768px`.

## Tác giả & Liên hệ

- **Sinh viên:** Phan Huy Tuan
- **Mã sinh viên:** `2551261100`
- **GitHub:** [https://github.com/phanhuytuan](https://github.com/phanhuytuan)
- **Repository:** [cse122-2551261100](https://github.com/phanhuytuan/cse122-2551261100)
