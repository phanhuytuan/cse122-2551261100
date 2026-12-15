# Ex10 - Biểu Mẫu Liên Hệ Khách Hàng

## Mô tả

Dự án xây dựng **Biểu mẫu liên hệ khách hàng** bằng HTML5 và CSS3 với bố cục gọn gàng, dễ sử dụng:
- **Phần đầu (Header):** Tiêu đề và mô tả ngắn hướng dẫn người dùng điền thông tin.
- **Các trường nhập liệu:** Họ và tên, Email (bắt buộc), Số điện thoại, Chủ đề (dropdown chọn mục), Nội dung (`textarea`) và ô tick đồng ý nhận email phản hồi.
- **Nhóm nút thao tác:** Nút **Gửi liên hệ** và **Nhập lại** với hiệu ứng hover rõ ràng.
- Hỗ trợ giao diện đáp ứng (Responsive) cho màn hình nhỏ (`<= 600px`), sử dụng biến CSS (`:root`) và tự động chuyển chế độ tối (Dark Mode) theo cài đặt hệ thống.

### Ảnh minh họa

![Minh họa biểu mẫu liên hệ khách hàng](images/image.png)

## Cài đặt với Live Server

1. Mở Visual Studio Code (VS Code).
2. Chọn mục **Extensions** (phím tắt `Ctrl + Shift + X`).
3. Tìm kiếm tiện ích **Live Server** (của *Ritwick Dey*) và nhấn **Install**.
4. Mở thư mục `ex10` trong VS Code.

## Cách sử dụng

1. Mở tệp `index.html` trong VS Code.
2. Nhấn chuột phải vào nội dung tệp và chọn **Open with Live Server** (hoặc nhấn nút **Go Live** ở góc dưới bên phải thanh trạng thái).
3. Trình duyệt sẽ tự động mở trang biểu mẫu liên hệ và tự cập nhật mỗi khi bạn lưu thay đổi.
4. Để tùy chỉnh biểu mẫu, bạn chỉnh sửa các trường nhập liệu trong `index.html` và thay đổi màu sắc, biến CSS (`:root`) trong `css/style.css`.

## Tệp chính

```text
ex10/
├── index.html       # Cấu trúc HTML của biểu mẫu liên hệ khách hàng
├── css/
│   └── style.css    # Định kiểu giao diện (CSS Variables, Grid, Flexbox, Responsive, Dark Mode)
├── images/
│   └── image.png    # Ảnh minh họa kết quả giao diện
└── README.md        # Tài liệu hướng dẫn dự án
```

## Tác giả & Liên hệ

- **Tác giả:** Phan Huy Tuan
- **GitHub:** [https://github.com/phanhuytuan](https://github.com/phanhuytuan)
- **Repository:** [cse122-2551261100](https://github.com/phanhuytuan/cse122-2551261100)
