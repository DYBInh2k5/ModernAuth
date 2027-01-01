# 🔐 ModernAuth — Enterprise Authentication System

Hệ thống xác thực người dùng toàn diện, giao diện SaaS hiện đại được xây dựng với **Next.js 14 (App Router)**, **NextAuth v4**, **Prisma + Neon PostgreSQL**, **Resend** và **Tailwind CSS**.

> 🌐 **Live Demo**: [https://modern-auth-seven.vercel.app](https://modern-auth-seven.vercel.app)  
> 📘 **Hướng dẫn tái sử dụng cho dự án khác**: Xem [AUTH_INTEGRATION.md](./AUTH_INTEGRATION.md)

---

## ✨ Tính năng nổi bật

### 🔑 Đa phương thức đăng nhập (5+ Methods)
- **Email + Password**: Cảnh báo CapsLock, ghi nhớ phiên, ẩn/hiện mật khẩu, xác thực qua Zod + `bcryptjs`.
- **Email OTP 6 chữ số**: Nhập mã với `input-otp`, bộ đếm gửi lại mã 60s, lưu hash SHA-256 trên Neon PostgreSQL và gửi email thật qua **Resend**.
- **Phone / SMS OTP**: Chọn mã quốc gia (`+84`, `+1`, `+81`, `+82`, `+65`) và xác thực mã 6 số.
- **Enterprise SSO**: Tự động nhận diện Identity Provider (Okta SAML 2.0, Microsoft Entra ID, Google Workspace) theo tên miền doanh nghiệp.
- **QR Code Login**: Tạo phiên QR bảo mật tự động làm mới mỗi 60s và polling trạng thái thời gian thực.
- **OAuth 2.0**: Tích hợp sẵn **Google**, **GitHub**, **Discord**, **Apple** (tự động kích hoạt khi có biến môi trường).
- **Magic Link**: Đăng nhập không cần mật khẩu qua email (Resend).
- **Passkey / WebAuthn**: Hỗ trợ xác thực sinh trắc học (Face ID / Touch ID / Security Key).

### 🎨 Giao diện & Trải nghiệm (UI/UX)
- **3 Chế độ Layout trực tiếp**: Chuyển đổi tức thì giữa **Split** (2 cột + ảnh nền 3D), **Aurora** (kính mờ cực quang) và **Minimal** (lưới tối giản).
- **4 Tông màu Preset**: **Crimson Pulse**, **Midnight Indigo**, **Emerald Vault**, **Amber Gold** + **Dark/Light Mode**.
- **Thanh đo độ mạnh mật khẩu**: Kiểm tra 4 tiêu chí thời gian thực ở trang Đăng ký (`/register`) và Đặt lại mật khẩu (`/reset-password`).
- **Toast & Animation**: Thông báo hiện đại với `sonner`, chuyển động mượt với `framer-motion` và hiệu ứng `canvas-confetti`.

### 🛡️ Bảo mật & Quản trị
- **Security & 2FA Center (`/security`)**: Thiết lập bảo mật 2 lớp **2FA / TOTP** (`otplib` + QR cho Google Authenticator / Authy + Backup Codes), quản lý Passkey, thu hồi phiên thiết bị từ xa, xem Audit Log.
- **Admin & RBAC Console (`/admin`)**: Quản lý danh sách người dùng từ Neon PostgreSQL, tìm kiếm, phân quyền `Admin / Moderator / User` và khóa/mở khóa tài khoản.
- **Hồ sơ cá nhân (`/profile`)**: Cập nhật họ tên, số điện thoại đồng bộ trực tiếp với Neon PostgreSQL và ghi nhận Audit Log.
- **Rate Limiting & Bot Protection**: Giới hạn tần suất theo IP (`lib/rate-limit.ts`) và tích hợp sẵn **Cloudflare Turnstile** (`@marsidev/react-turnstile`).

---

## 🛠️ Công nghệ sử dụng

- **Framework**: Next.js 14 (App Router), React 18, TypeScript
- **Authentication**: NextAuth v4, `@next-auth/prisma-adapter`, `bcryptjs`, `otplib`, `@simplewebauthn/server`
- **Database**: PostgreSQL (**Neon**) + Prisma ORM v5
- **Email**: Resend (Magic Link, Email OTP, Password Reset)
- **UI & Plugins**: Tailwind CSS, `tailwindcss-animate`, Framer Motion, Lucide React, `sonner`, `input-otp`, `qrcode.react`, `canvas-confetti`, `@marsidev/react-turnstile`
- **Validation**: React Hook Form + Zod

---

## 🗺️ Các trang chính trong hệ thống

| Đường dẫn | Mô tả |
| --- | --- |
| `/` | Trang chủ giới thiệu + Hero 3D Showcase & liên kết nhanh |
| `/login` | Trang đăng nhập 5 tab (Password, Email OTP, SMS, SSO, QR) + OAuth + Passkey + Magic Link |
| `/register` | Đăng ký tài khoản với thanh đo độ mạnh mật khẩu & Turnstile |
| `/magic-link` | Gửi liên kết đăng nhập không cần mật khẩu |
| `/forgot-password` | Yêu cầu đặt lại mật khẩu qua email |
| `/reset-password` | Tạo mật khẩu mới từ token khôi phục |
| `/dashboard` | Trang làm việc sau khi đăng nhập + hiển thị Audit Log từ Neon |
| `/profile` | Cập nhật thông tin hồ sơ cá nhân (`/api/profile`) |
| `/security` | Trung tâm bảo mật: bật 2FA/TOTP QR, quản lý Passkey, phiên đăng nhập |
| `/admin` | Bảng quản trị người dùng & phân quyền RBAC (`/api/admin/users`) |

---

## 📁 Cấu trúc dự án

```text
ModernAuth/
├── app/
│   ├── (auth)/                  # Nhóm trang xác thực (Split/Aurora/Minimal layout)
│   │   ├── login/               # Đăng nhập đa phương thức
│   │   ├── register/            # Đăng ký tài khoản
│   │   ├── magic-link/          # Magic Link
│   │   ├── forgot-password/     # Quên mật khẩu
│   │   ├── reset-password/      # Đặt lại mật khẩu
│   │   └── layout.tsx           # AuthShell + Theme & Layout Switcher
│   ├── api/
│   │   ├── admin/users/         # API quản lý user & phân quyền RBAC
│   │   ├── profile/             # API đọc & cập nhật hồ sơ user
│   │   └── auth/                # API Register, OTP, QR, 2FA, Magic Link, Reset Password, Passkey
│   ├── admin/                   # Admin & RBAC Console
│   ├── dashboard/               # Dashboard người dùng (protected)
│   ├── profile/                 # Hồ sơ cá nhân
│   ├── security/                # Security & 2FA Center
│   ├── icon.svg                 # Favicon vector
│   ├── layout.tsx               # Root layout + ThemeProvider + Sonner Toaster
│   └── page.tsx                 # Homepage
├── components/
│   ├── auth/                    # LoginForm, OtpLoginForm, PhoneLoginForm, SsoLoginForm, QrLoginPanel, OAuthButtons, PasskeyButton...
│   ├── ui/                      # UI components cơ bản
│   ├── brand-logo.tsx           # Logo thương hiệu dùng chung
│   └── theme-toggle.tsx         # Nút chuyển Dark/Light mode
├── lib/
│   ├── auth.ts                  # Cấu hình NextAuth (Google, GitHub, Discord, Apple, Credentials)
│   ├── email.ts                 # Dịch vụ gửi email Resend (Magic Link, Reset Password, OTP)
│   ├── prisma.ts                # Prisma Client singleton
│   ├── rate-limit.ts            # Rate limiter theo IP
│   └── turnstile.ts             # Xác thực Cloudflare Turnstile
├── pages/api/auth/[...nextauth].ts
├── prisma/schema.prisma         # 8 bảng PostgreSQL (User, Account, Session, Authenticator, OtpCode, QrSession, AuditLog...)
├── public/images/               # Hình minh họa 3D & logo
├── .env.example                 # Mẫu biến môi trường
└── AUTH_INTEGRATION.md          # Hướng dẫn nhúng vào dự án khác
```

---

## 🚀 Cài đặt & Chạy Local

### 1. Tạo dự án từ Template (hoặc clone)
```bash
gh repo create my-auth-app --template DYBInh2k5/ModernAuth --clone
cd my-auth-app
```
Hoặc clone trực tiếp:
```bash
git clone https://github.com/DYBInh2k5/ModernAuth.git
cd ModernAuth
```

### 2. Cài đặt dependencies
```bash
npm install
```

### 3. Cấu hình biến môi trường
Tạo file `.env` từ file mẫu `.env.example`:
```bash
cp .env.example .env
```

Điền các thông số vào `.env`:
```env
# NextAuth
NEXTAUTH_SECRET="your-super-secret-key"
NEXTAUTH_URL="http://localhost:3000"

# Database (Neon PostgreSQL)
DATABASE_URL="postgresql://user:password@host:5432/neondb?sslmode=require"

# OAuth Providers (Tùy chọn)
GOOGLE_CLIENT_ID=""
GOOGLE_CLIENT_SECRET=""
GITHUB_CLIENT_ID=""
GITHUB_CLIENT_SECRET=""
DISCORD_CLIENT_ID=""
DISCORD_CLIENT_SECRET=""
APPLE_ID=""
APPLE_SECRET=""

# Email (Resend)
RESEND_API_KEY="re_..."
FROM_EMAIL="ModernAuth <onboarding@resend.dev>"

# Cloudflare Turnstile (Tùy chọn)
NEXT_PUBLIC_TURNSTILE_SITE_KEY=""
TURNSTILE_SECRET_KEY=""
```

### 4. Đồng bộ Database & Chạy server
```bash
npx prisma generate
npx prisma db push
npm run dev
```
Mở [http://localhost:3000](http://localhost:3000) để sử dụng.

---

## 🔧 Cấu hình OAuth Callback URLs

Khi deploy lên Vercel (hoặc chạy local), hãy khai báo đúng **Callback URL** tương ứng trong trang quản trị của từng nhà cung cấp:

- **Google Cloud Console**: `https://<domain-cua-ban>/api/auth/callback/google`
- **GitHub OAuth Apps**: `https://<domain-cua-ban>/api/auth/callback/github`
- **Discord Developer Portal**: `https://<domain-cua-ban>/api/auth/callback/discord`
- **Apple Developer**: `https://<domain-cua-ban>/api/auth/callback/apple`

---

## ☁️ Deploy lên Vercel

1. Import repository lên [Vercel](https://vercel.com) hoặc dùng Vercel CLI: `vercel --prod`.
2. Thêm đầy đủ các biến môi trường trong `.env` vào **Vercel Project → Settings → Environment Variables**.
3. `package.json` đã tích hợp sẵn `"postinstall": "prisma generate"` để tự động build Prisma Client trên Vercel.

---

## 👨‍💻 Tác giả

**Đỗ Yến Bình** — [@DYBInh2k5](https://github.com/DYBInh2k5)  
Email: `binh.vd01500@sinhvien.hoasen.edu.vn`

## 📄 License

MIT License
