# Bài 21: Bố cục cổng thông tin 4 vùng với CSS Grid Areas

## Giới thiệu bài tập

Bài thực hành số 21 học phần **Nền tảng Phát triển Web (CSE122)** — xây dựng bố cục cổng thông tin 4 vùng (`banner`, `menu`, `main`, `qc`) bằng `grid-template-areas` thay thế hoàn toàn `<frameset>` lỗi thời, kèm quy tắc `@media` tự động gộp về 1 cột theo thứ tự `banner → menu → main → qc` trên thiết bị di động.

## Minh họa giao diện

![Giao diện Bài 21 – Cổng thông tin 4 vùng CSS Grid Areas](images/preview.png)

## Công nghệ sử dụng

- **HTML5:** Cấu trúc ngữ nghĩa (`header[role="banner"]`, `nav`, `main#html`, `aside`, `section`), hỗ trợ `aria-current="page"` và `loading="lazy" decoding="async"`.
- **CSS3:**
  - Bố cục `grid-template-areas: "banner banner banner" "menu main qc"`.
  - Menu chuyển sắc đỏ `#C62828 → #8E0000`, viền nhấn mục đang chọn và tương phản `:focus-visible` trên cả nền tối.
  - Vùng `main` chống tràn chữ bằng `overflow-wrap: break-word`.
  - Hỗ trợ Responsive (`960px` cho tablet / `768px` cho di động), `@media print`, `prefers-reduced-motion` và Dark Mode.

## Cấu trúc thư mục

```text
ex21/
├── index.html          # Cấu trúc 4 vùng banner, menu, main và quảng cáo
├── css/
│   └── style.css       # Định kiểu CSS Grid Areas, Responsive & Dark Mode
├── images/
│   ├── LogoTT.gif      # Logo trên banner
│   ├── Nen_banner.jpg  # Ảnh nền banner
│   ├── Nen6.GIF        # Ảnh nền phụ trợ
│   ├── Qcao01.gif      # Ảnh quảng cáo 1
│   ├── Qcao02.gif      # Ảnh quảng cáo 2
│   └── preview.png     # Ảnh chụp minh họa giao diện
├── .gitignore          # Loại trừ tệp tạm và cấu hình không cần thiết
└── README.md           # Tài liệu hướng dẫn bài tập
```

## Cài đặt & Cách sử dụng

1. Clone repository về máy (nếu chưa có):
   ```bash
   git clone https://github.com/phanhuytuan/cse122-2551261100.git
   ```
2. Mở thư mục `ex21` trong **Visual Studio Code**.
3. Cài tiện ích **Live Server** (tác giả *Ritwick Dey*) từ mục **Extensions** (`Ctrl + Shift + X`).
4. Mở `index.html`, nhấn chuột phải chọn **Open with Live Server** (hoặc nhấn **Go Live**).
5. Thay đổi độ rộng trình duyệt qua mốc `960px` và `768px` để quan sát bố cục tự co giãn.

## Tác giả & Liên hệ

- **Sinh viên:** Phan Huy Tuan
- **Mã sinh viên:** `2551261100`
- **GitHub:** [https://github.com/phanhuytuan](https://github.com/phanhuytuan)
- **Repository:** [cse122-2551261100](https://github.com/phanhuytuan/cse122-2551261100)
