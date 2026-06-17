# Yêu, Tương Quan và Cách Ta Sống — Nền Tảng Đọc Học Thuật Cao Cấp

Trang web giới thiệu bài nghiên cứu chuyên sâu về **"Yêu, Tương Quan và Cách Ta Sống"** dưới góc độ Thần học Công giáo và Luân lý Xã hội. Ứng dụng được xây dựng theo phong cách thiết kế dài kỳ (Long-read) tối giản, tinh tế và sang trọng, kết hợp thẩm mỹ cổ kính của Giáo hội (với các tông màu chủ đạo: Giấy da cổ, Vàng Vatican, Đỏ Burgundy và Than đá) và các công nghệ giao diện hiện đại.

---

## 🌟 Tính Năng Nổi Bật

### 📖 Trải Nghiệm Đọc Học Thuật Thượng Hạng
*   **Thẩm Mỹ Độc Bản (Catholic Aesthetics)**: Sử dụng bảng màu chọn lọc cùng font chữ serif tinh tế phỏng theo các bản in thánh nhạc cổ kính, mang lại cảm giác trang trọng và thiêng liêng.
*   **Menu Công Cụ Thu Gọn (Settings Panel)**: Nút cài đặt (⚙️) ở góc màn hình mở ra menu tùy chỉnh giao diện thông minh:
    *   **Chế độ Sáng/Tối (Dark Mode)**: Tự động tương thích hệ thống hoặc chuyển đổi thủ công sang màu nền than đá dịu mắt.
    *   **Thay đổi kích cỡ chữ (Font Sizer)**: Hỗ trợ 3 cấp độ (Nhỏ, Vừa, Lớn) giúp tối ưu hóa khả năng đọc cho mọi lứa tuổi, tự động lưu lựa chọn qua `localStorage`.
    *   **Chế độ Tập Trung (Focus Mode)**: Làm mờ toàn bộ các thành phần điều hướng phụ xung quanh, giúp độc giả tập trung 100% vào dòng chảy văn bản.
*   **Chú Thích Nguồn Thông Minh (Citations Tooltip)**: Rê chuột vào số chú thích trong văn bản sẽ hiển thị ngay hộp thông tin rút gọn về tác giả, tác phẩm hoặc văn kiện gốc mà không cần phải cuộn trang. Click vào số chú thích sẽ cuộn mượt mà đến phần thư mục ở cuối trang.
*   **Neo Đường Dẫn Đầu Mục (Anchor Links)**: Mỗi tiêu đề chương (H2, H3) đều có liên kết neo (🔗). Khi click vào, URL chứa mã định danh mục đó sẽ được tự động sao chép vào bộ nhớ đệm giúp chia sẻ trực tiếp đoạn trích cụ thể.

### 📱 Tương Thích Di Động Toàn Diện (Mobile Responsive)
*   **Thanh Mục Lục Di Động (Mobile Drawer)**: Nút mục lục nổi (Floating FAB) tiện lợi giúp độc giả mở nhanh sơ đồ bài nghiên cứu và chuyển mục tức thì.
*   **Tối Ưu Hóa Typography**: Tự động chuyển đổi chế độ căn lề từ căn đều hai bên (`justify` - trên máy tính) sang căn lề trái (`left` - trên di động) nhằm tránh tạo ra các khoảng trống chữ không đều trên màn hình hẹp.
*   **Bảng Biểu Co Giãn**: Các bảng so sánh, bảng nhân học đều hỗ trợ cuộn ngang mượt mà (`overflow-x-auto`) với kích thước cột tối thiểu để thông tin không bao giờ bị bóp nghẹt.

### 🖨️ Định Dạng In Ấn & Xuất Bản PDF Hoàn Hảo
*   Trang web được thiết kế CSS `@media print` chuyên biệt. Khi nhấn `Ctrl + P` hoặc chọn biểu tượng Máy in từ Menu cài đặt, toàn bộ các nút điều khiển, thanh tiến trình đọc, mục lục sẽ tự động ẩn đi. Bài viết sẽ được chuyển đổi về định dạng đen trắng chuẩn học thuật để in ra giấy hoặc xuất file PDF sạch đẹp nhất.

### 🚀 Tối Ưu Hóa Tìm Kiếm (SEO) & Chia Sẻ Mạng Xã Hội
*   **Dữ Liệu Cấu Trúc**: Tích hợp Schema `ScholarlyArticle` của Google (JSON-LD) giúp công cụ tìm kiếm nhận diện đây là một bài nghiên cứu khoa học chính quy.
*   **Open Graph & Twitter Cards**: Tích hợp đầy đủ mô tả, tiêu đề và ảnh bìa chia sẻ chuyên nghiệp (`og-image.png`) chất lượng cao.

---

## 🛠️ Công Nghệ Sử Dụng

*   **Framework**: [Next.js](https://nextjs.org/) (App Router, React Server Components)
*   **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
*   **Hiệu ứng & Hoạt họa**: [Framer Motion](https://www.framer.com/motion/)
*   **Icons**: [Lucide React](https://lucide.dev/)
*   **Theme Management**: [next-themes](https://github.com/pacocoursey/next-themes)

---

## 📁 Cấu Trúc Thư Mục Chính

```text
ytcg-web/
├── app/
│   ├── globals.css      # Cấu hình Tailwind v4, Theme màu, Font Sizer, In ấn
│   ├── layout.tsx       # Quản lý Layout, JSON-LD Schema, SEO Metadata
│   └── page.tsx         # Trang chủ Server Component kết nối các phân đoạn chính
├── components/
│   ├── Footer.tsx               # Phần chân trang
│   ├── HeroSection.tsx          # Phần tiêu đề đầu bài viết với hiệu ứng mở đầu
│   ├── MarkdownRenderer.tsx     # Bộ phân tích khối dữ liệu & hiển thị bài viết
│   ├── ReadingProgressBar.tsx   # Thanh tiến trình đọc trên cùng
│   ├── ReadingProvider.tsx      # Quản lý trạng thái cỡ chữ và chế độ tập trung
│   ├── ReadingSettings.tsx      # Bảng điều khiển cài đặt nổi (Dropdown)
│   ├── ReferencesSection.tsx    # Phần danh sách tài liệu tham khảo
│   ├── TableOfContents.tsx      # Thanh mục lục (Desktop & Mobile Drawer)
│   └── ThemeProvider.tsx        # Cấu hình đổi theme sáng/tối
├── lib/
│   └── parseContent.ts  # Bộ phân tích văn bản gốc YTCG.md, nhận diện bảng và chú thích
└── public/
    └── og-image.png     # Ảnh bìa Open Graph chất lượng cao
```

*Lưu ý: Nội dung bài nghiên cứu được tự động phân tích trực tiếp từ file dữ liệu gốc ở thư mục cha: `../YTCG.md`.*

---

## 💻 Hướng Dẫn Cài Đặt và Chạy Dự Án

### 1. Cài đặt các thư viện phụ thuộc
Di chuyển vào thư mục dự án và chạy lệnh cài đặt:
```bash
npm install
```

### 2. Chạy môi trường phát triển (Local Development)
Khởi chạy máy chủ phát triển cục bộ:
```bash
npm run dev
```
Sau đó truy cập địa chỉ [http://localhost:3000](http://localhost:3000) trên trình duyệt để kiểm tra.

### 3. Đóng gói sản phẩm (Production Build)
Để build trang web tối ưu hóa phục vụ triển khai thực tế (deploy):
```bash
npm run build
```

Sau khi hoàn thành, bạn có thể kiểm tra sản phẩm đã build bằng cách chạy:
```bash
npm run start
```

---

## ✝️ Thiết Kế Mỹ Thuật Giáo Hội
Trang web sử dụng các biến màu CSS đặc trưng tại [globals.css](file:///d:/YTCG/ytcg-web/app/globals.css):
*   `--color-parchment`: Màu giấy da gà cổ điển (`#F9F8F6`) tạo cảm giác dễ đọc, giảm lóa.
*   `--color-vatican-gold`: Màu vàng kim triều giáo hoàng (`#D4AF37`) làm điểm nhấn sang trọng.
*   `--color-burgundy`: Màu đỏ rượu vang Burgundy (`#7C2D2D`) tượng trưng cho sự trang nghiêm học thuật.
*   `--color-charcoal`: Màu xám than đá đen (`#1F2937`) dùng cho văn bản chính để giảm độ tương phản quá gắt của màu đen tuyền.
