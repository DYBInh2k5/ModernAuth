# ModernAuth - Hệ thống đăng nhập hiện đại

Một hệ thống đăng nhập/đăng ký hiện đại được xây dựng với NextAuth v4, Next.js 14, và Tailwind CSS.

## ✨ Tính năng

### 🔐 Bảo mật cao
- **NextAuth v4** - Framework xác thực ổn định
- **JWT Tokens** - Bảo mật session
- **bcrypt** - Mã hóa mật khẩu
- **Middleware** - Bảo vệ routes

### 🚀 Đăng nhập đa dạng
- **Email + Password** - Đăng nhập truyền thống
- **OAuth 2.0** - Google, GitHub
- **Magic Link** - Đăng nhập không mật khẩu qua email
- **Passkey/WebAuthn** - Xác thực sinh trắc học
- **Forgot Password** - Đặt lại mật khẩu qua email

### 🎨 UI/UX hiện đại
- **Tailwind CSS** - Styling hiện đại
- **Dark/Light Mode** - Chuyển đổi theme
- **Glass Morphism** - Hiệu ứng kính mờ
- **Animations** - Chuyển động mượt mà
- **Responsive** - Tương thích mọi thiết bị

## 🛠️ Công nghệ sử dụng

- **Next.js 14** - React framework
- **NextAuth v4** - Authentication (ổn định)
- **Prisma** - Database ORM
- **SQLite** - Database (dev)
- **Tailwind CSS** - Styling
- **TypeScript** - Type safety
- **Zod** - Schema validation
- **React Hook Form** - Form handling

## 🚀 Cài đặt

1. **Clone repository**
```bash
git clone <repository-url>
cd modern-auth-app
```

2. **Cài đặt dependencies**
```bash
npm install
# hoặc
yarn install
```

3. **Cấu hình environment variables**
Tạo file `.env.local`:
```env
# NextAuth
NEXTAUTH_SECRET=your-secret-key-here-change-in-production
NEXTAUTH_URL=http://localhost:3000

# Database
DATABASE_URL="file:./dev.db"

# OAuth Providers (tùy chọn)
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret

GITHUB_CLIENT_ID=your-github-client-id
GITHUB_CLIENT_SECRET=your-github-client-secret

# Email (Resend) - cho Magic Link và Forgot Password
RESEND_API_KEY=your-resend-api-key
FROM_EMAIL=noreply@yourdomain.com
```

4. **Setup database**
```bash
npx prisma generate
npx prisma db push
```

5. **Chạy development server**
```bash
npm run dev
# hoặc
yarn dev
```

Mở [http://localhost:3000](http://localhost:3000) để xem kết quả.

## 📁 Cấu trúc dự án

```
my-app/
├── app/                     # App Router (Next.js 13+)
│   ├── (auth)/              # Auth pages group
│   │   ├── login/           # Trang đăng nhập
│   │   ├── register/        # Trang đăng ký
│   │   ├── forgot-password/ # Trang quên mật khẩu
│   │   ├── magic-link/      # Trang Magic Link
│   │   └── layout.tsx       # Layout cho auth pages
│   ├── api/auth/            # API routes cho auth
│   │   ├── register/        # API đăng ký
│   │   ├── magic-link/      # API Magic Link
│   │   ├── forgot-password/ # API quên mật khẩu
│   │   └── passkey/         # API Passkey/WebAuthn
│   ├── dashboard/           # Trang sau khi đăng nhập
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Homepage
├── pages/api/auth/          # NextAuth API (Pages Router)
│   └── [...nextauth].ts     # NextAuth configuration
├── components/
│   ├── auth/                # Auth components
│   │   ├── login-form.tsx
│   │   ├── register-form.tsx
│   │   ├── oauth-buttons.tsx
│   │   ├── magic-link-form.tsx
│   │   ├── forgot-password-form.tsx
│   │   ├── passkey-button.tsx
│   │   └── signout-button.tsx
│   ├── ui/                  # UI components (shadcn style)
│   │   ├── button.tsx
│   │   ├── input.tsx
│   │   ├── card.tsx
│   │   └── label.tsx
│   ├── theme-provider.tsx
│   └── theme-toggle.tsx
├── lib/
│   ├── auth.ts              # NextAuth configuration
│   ├── prisma.ts            # Prisma client
│   ├── email.ts             # Email service (Resend)
│   └── utils.ts             # Utility functions
├── prisma/
│   └── schema.prisma        # Database schema
├── middleware.ts            # Route protection
└── next.config.mjs
```

## 🔧 Cấu hình OAuth

### Google OAuth
1. Truy cập [Google Cloud Console](https://console.cloud.google.com/)
2. Tạo project mới hoặc chọn project có sẵn
3. Bật Google+ API
4. Tạo OAuth 2.0 credentials
5. Thêm `http://localhost:3000/api/auth/callback/google` vào Authorized redirect URIs

### GitHub OAuth
1. Truy cập GitHub Settings > Developer settings > OAuth Apps
2. Tạo New OAuth App
3. Thêm `http://localhost:3000/api/auth/callback/github` vào Authorization callback URL

## 🚀 Deploy

### Vercel (Khuyến nghị)
1. Push code lên GitHub
2. Import project vào Vercel
3. Thêm environment variables
4. Cập nhật `NEXTAUTH_URL` thành domain production
5. Deploy!

### Các platform khác
- **Netlify**
- **Railway** 
- **Heroku**

## 🐛 Troubleshooting

### Lỗi thường gặp:

1. **Module not found errors**: Chạy `npm install` để cài đặt dependencies
2. **Database errors**: Chạy `npx prisma generate && npx prisma db push`
3. **OAuth errors**: Kiểm tra CLIENT_ID và CLIENT_SECRET trong `.env.local`
4. **NEXTAUTH_SECRET**: Tạo secret key mới với `openssl rand -base64 32`

### Development tips:
- Sử dụng `npm run dev` để chạy development server
- Kiểm tra console browser để debug client-side errors
- Kiểm tra terminal để debug server-side errors

## 📝 Roadmap

- [x] Email + Password authentication
- [x] OAuth (Google, GitHub)
- [x] Protected routes với middleware
- [x] Dark/Light mode
- [x] Responsive design
- [x] Magic Link authentication
- [x] Passkey/WebAuthn support
- [x] Password reset (Forgot Password)
- [ ] 2FA/TOTP
- [ ] Email verification
- [ ] Rate limiting
- [ ] Admin dashboard
- [ ] User roles & permissions

## 👨‍💻 Tác giả

**Đỗ Yến Bình** - [DYBInh2k5](https://github.com/DYBInh2k5)
- Email: binh.vd01500@sinhvien.hoasen.edu.vn
- GitHub: [@DYBInh2k5](https://github.com/DYBInh2k5)

## 🤝 Đóng góp

Mọi đóng góp đều được chào đón! Hãy tạo issue hoặc pull request.

## 📄 License

MIT License - xem file [LICENSE](LICENSE) để biết thêm chi tiết.