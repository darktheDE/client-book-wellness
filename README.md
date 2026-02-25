# 🧠 PSYBOOK AI - Sổ tay Tâm lý Thông minh

![Next.js](https://img.shields.io/badge/Next.js-16.1-black?style=for-the-badge&logo=next.js)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-4.0-38B2AC?style=for-the-badge&logo=tailwind-css)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-12.0-black?style=for-the-badge&logo=framer)

> Cuốn sổ tay được thiết kế như một "bản đồ tâm lý" dành riêng cho giới trẻ trong thời đại số. Kết hợp kiến thức khoa học thần kinh với các phương pháp thực hành, giúp thấu hiểu bản thân và chăm sóc sức khỏe tinh thần giữa nhịp sống hiện đại. 🌿

---

## ✨ Tính năng nổi bật của Ứng dụng (Web App)

1. **Giao diện Thiền định & Tối giản (Zen UI):** Sử dụng hệ thống Soft UI, màu sắc thư giãn (Sage, Soft Blue, Warm White) kết hợp với các hiệu ứng chuyển động mượt mà (Framer Motion).
2. **Trình Đọc Sách Tương Tác (PDF Flipbook):** Tích hợp công nghệ lật trang 3D chân thực, hỗ trợ phóng to/thu nhỏ và tương thích hoàn hảo trên các thiết bị di động.
3. **PsyBot - Bạn Đồng Hành AI:** Trợ lý ảo được thiết kế riêng biệt, sẵn sàng lắng nghe, tư vấn và hướng dẫn thực hành dựa trên kiến thức từ cuốn sổ tay PSYBOOK AI.
4. **Trải nghiệm Đa Nền Tảng:** Tự động điều chỉnh giao diện hiển thị xuất sắc trên Desktop, Tablet và Mobile.

---

## 📚 Nội dung Sổ tay Tâm lý

### 1. Nền tảng Lý thuyết (Tâm lý và Não bộ)
* **Lý thuyết hành vi:** Điều kiện hóa cổ điển (Pavlov), Điều kiện hóa tạo tác (Skinner), Lý thuyết so sánh xã hội (Festinger).
* **Nền tảng não bộ:** Cơ chế Dopamine, vai trò của Hạch hạnh nhân (Amygdala) và Vỏ não trước trán.

### 2. Các hiện tượng tâm lý trong Kỷ nguyên số
* **Hội chứng điển hình:** FOMO (Nỗi sợ bị bỏ lỡ), Burnout (Kiệt sức), Hiệu ứng đám đông (Bandwagon effect).
* **3 Khái niệm mới do tác giả đề xuất:**
  * **Moodleak (Rò rỉ cảm xúc thụ động):** Tiêu hao quá nhiều cảm xúc cho sự "mong đợi" (xem review, trailer) làm giảm sự hứng thú ở trải nghiệm thực.
  * **Brainburst ("Nổ rồi tắt"):** Tư duy bùng nổ cực đại để đáp ứng áp lực tức thời, dẫn đến sụt giảm sinh lực tinh thần nghiêm trọng ngay sau đó.
  * **Adaptive Withdrawal (Rút lui thích ứng):** Cơ chế tự bảo vệ khi hệ thần kinh quá tải, chủ động thu mình để hồi phục năng lượng.

### 3. Phương pháp Thực hành (Bản đồ Chăm sóc Bản thân)
* **EmoCare Kit:** Lắng nghe nhạc tỉnh thức, Vẽ tự do, Ghép ảnh truyền động lực.
* **Emotion Reset Trio:** Kỹ thuật tiếp đất (Grounding 5-4-3-2-1), Viết tự do, Nhạc tần số sâu.
* **Focus Inward Trio:** Nhật ký theo dõi cảm xúc, Quét sự biết ơn (Gratitude Scan).

---

## 💻 Hướng dẫn Cài đặt & Chạy dự án

Dự án được khởi tạo bằng `Next.js` (App Router) và trình quản lý gói `pnpm`.

### Yêu cầu hệ thống:
* Node.js (phiên bản 18+ trở lên)
* pnpm (trình quản lý gói cài đặt qua npm: `npm i -g pnpm`)

### Các bước cài đặt:

1. **Clone repository và di chuyển vào thư mục:**
   ```bash
   git clone <repo-url>
   cd client-book-wellness
   ```

2. **Cài đặt các gói phụ thuộc:**
   ```bash
   pnpm install
   ```

3. **Khởi chạy môi trường phát triển (Development):**
   ```bash
   pnpm run dev
   ```
   *Truy cập `http://localhost:3000` để trải nghiệm ứng dụng.*

4. **Build bản Production:**
   ```bash
   pnpm run build
   pnpm run start
   ```

---

## 📁 Cấu trúc Thư mục (Folder Structure)

Dự án tuân thủ cấu trúc App Router tiêu chuẩn của Next.js:

```text
client-book-wellness/
├── app/                  # Chứa toàn bộ logic định tuyến (App Router)
│   ├── chat/             # Giao diện trò chuyện với Trợ lý ảo PsyBot AI
│   ├── docs/             # Giao diện trình đọc sách PDF tương tác
│   ├── globals.css       # File CSS toàn cục chứa các biến màu Tailwind & Theme
│   ├── layout.tsx        # Layout gốc, nạp Font chữ (Inter, Lora) và định dạng base
│   └── page.tsx          # Trang chủ Landing Page (Khu vực Hero, Lý thuyết, Phương pháp)
├── components/           # Các Component React dùng chung
│   ├── ui/               # Tập hợp các UI Components cơ bản từ shadcn/ui (Button, Card, v.v)
│   ├── fade-in.tsx       # Component hỗ trợ hiệu ứng hiển thị Fade In khi cuộn trang
│   └── pdf-flipbook.tsx  # Component xử lý hiển thị PDF với hiệu ứng lật trang 3D
├── lib/                  # Chứa các hàm tiện ích
│   └── utils.ts          # Hàm tiện ích dùng chung (ví dụ: gộp class cn)
├── public/               # Chứa các file tĩnh (Static assets)
│   ├── bot-avatar.png    # Ảnh đại diện cho AI PsyBot
│   └── sach moi.pdf      # File sách định dạng PDF
├── components.json       # Tệp cấu hình cho shadcn/ui
├── next.config.ts        # Tệp cấu hình cho Next.js
├── tailwind.config.ts    # Tệp cấu hình giao diện của Tailwind CSS
├── tsconfig.json         # Tệp cấu hình gốc của TypeScript
└── package.json          # Tệp định nghĩa các dependencies và scripts (pnpm)
```

---

## 👥 Đội ngũ thực hiện

Cuốn "PSYBOOK AI - Sổ tay Tâm lý Thông minh" được biên soạn và phát triển dựa trên sự cống hiến của:

* **Biên soạn Nội dung & Thiết kế:** Bảo Ngọc, Thục Quyên
* **Phát triển Phần mềm (Web & AI):** Việt Anh

> *"Thu mình không phải là trốn chạy, đó là cách bạn sạc lại chính mình."* 🔋