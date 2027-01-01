# Hướng dẫn Tái sử dụng & Tích hợp ModernAuth

Tài liệu này hướng dẫn 3 cách nhanh nhất để mang toàn bộ hệ thống đăng nhập của **ModernAuth** sang các dự án mới.

---

## Cách 1: Tạo dự án mới từ GitHub Template (Khuyến nghị — 1 phút)

Repository `DYBInh2k5/ModernAuth` đã được bật chế độ **Template repository**.

```bash
# 1. Tạo repo mới từ template và clone về máy
gh repo create ten-du-an-moi --template DYBInh2k5/ModernAuth --clone
cd ten-du-an-moi

# 2. Cài đặt dependencies
npm install

# 3. Tạo file .env từ mẫu và điền DATABASE_URL, NEXTAUTH_SECRET, OAuth, RESEND_API_KEY
cp .env.example .env

# 4. Đồng bộ database PostgreSQL (Neon / Supabase)
npx prisma generate
npx prisma db push

# 5. Chạy thử local
npm run dev
```

---

## Cách 2: Tích hợp vào dự án Next.js (App Router) đã có sẵn

### Bước 1: Cài đặt các thư viện cần thiết
```bash
npm install next-auth @next-auth/prisma-adapter @prisma/client bcryptjs resend otplib input-otp qrcode.react sonner framer-motion @marsidev/react-turnstile lucide-react canvas-confetti tailwindcss-animate
npm install -D prisma @types/bcryptjs @types/canvas-confetti
```

### Bước 2: Copy các file & thư mục cốt lõi
1. **Giao diện Auth**:
   - `app/(auth)/` (gồm `layout.tsx`, `login/`, `register/`, `magic-link/`, `forgot-password/`, `reset-password/`)
   - `components/auth/` (toàn bộ form, OTP, SMS, SSO, QR, OAuth, Passkey, Theme context, Turnstile)
   - `components/brand-logo.tsx`, `components/theme-toggle.tsx`, `components/theme-provider.tsx`
   - `public/images/` (logo và hình nền 3D)
2. **Backend & API**:
   - `lib/auth.ts`, `lib/prisma.ts`, `lib/email.ts`, `lib/rate-limit.ts`, `lib/turnstile.ts`, `lib/utils.ts`
   - `pages/api/auth/[...nextauth].ts`
   - `app/api/auth/` (register, otp, qr, 2fa, magic-link, forgot-password, reset-password, passkey)
   - `middleware.ts`
   - `types/next-auth.d.ts`
3. **Database**:
   - Copy các model trong `prisma/schema.prisma` (`User`, `Account`, `Session`, `VerificationToken`, `Authenticator`, `OtpCode`, `QrSession`, `AuditLog`) và chạy `npx prisma db push`.
4. **Toaster & Theme**:
   - Bọc `ThemeProvider` và `<Toaster />` (từ `sonner`) trong `app/layout.tsx` như mẫu của ModernAuth.

---

## Cách 3: Dùng làm Auth Server trung tâm (Shared Database / SSO)

Nếu bạn xây nhiều ứng dụng khác nhau (Web bán hàng, CRM, Admin Portal) và muốn dùng chung 1 hệ thống tài khoản:
- Dùng chung `DATABASE_URL` (Neon Postgres) và `NEXTAUTH_SECRET` giữa các ứng dụng Next.js.
- Mọi user đăng ký qua Google, GitHub, Email/Password hoặc OTP đều được lưu tập trung tại một nơi duy nhất.

---

## Biến môi trường cần thiết trên Vercel

Xem chi tiết trong `.env.example`:
- `DATABASE_URL` (Neon PostgreSQL)
- `NEXTAUTH_SECRET` & `NEXTAUTH_URL`
- `GOOGLE_CLIENT_ID` & `GOOGLE_CLIENT_SECRET`
- `GITHUB_CLIENT_ID` & `GITHUB_CLIENT_SECRET`
- `RESEND_API_KEY` & `FROM_EMAIL`
- *(Tùy chọn)* `DISCORD_CLIENT_ID/SECRET`, `APPLE_ID/SECRET`, `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY`
