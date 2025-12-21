# 🧪 Hướng dẫn Test Hệ thống

## 🚀 Khởi động

Server đang chạy tại: **http://localhost:3000**

## ✅ Các tính năng cần test

### 1. 🏠 Trang chủ (/)
- [ ] Hiển thị đúng gradient background
- [ ] Dark/Light mode toggle hoạt động
- [ ] Animations chạy mượt
- [ ] Nút "Đăng nhập" và "Đăng ký" hoạt động

### 2. 📝 Đăng ký (/register)
**Test case:**
1. Truy cập http://localhost:3000/register
2. Nhập thông tin:
   - Họ tên: Test User
   - Email: test@example.com
   - Password: 123456
   - Confirm Password: 123456
3. Click "Đăng ký"
4. Kiểm tra:
   - [ ] Form validation hoạt động
   - [ ] Hiển thị loading state
   - [ ] Redirect về /login sau khi thành công
   - [ ] Hiển thị thông báo lỗi nếu email đã tồn tại

### 3. 🔑 Đăng nhập (/login)
**Test case 1: Email + Password**
1. Truy cập http://localhost:3000/login
2. Nhập:
   - Email: test@example.com
   - Password: 123456
3. Click "Đăng nhập"
4. Kiểm tra:
   - [ ] Redirect đến /dashboard nếu thành công
   - [ ] Hiển thị lỗi nếu sai mật khẩu

**Test case 2: OAuth (Google/GitHub)**
1. Click nút "Tiếp tục với Google" hoặc "Tiếp tục với GitHub"
2. Kiểm tra:
   - [ ] Redirect đến trang OAuth provider
   - [ ] Cần cấu hình CLIENT_ID và CLIENT_SECRET trong .env.local

**Test case 3: Passkey**
1. Click "Đăng nhập với Passkey"
2. Kiểm tra:
   - [ ] Hiển thị prompt sinh trắc học (nếu thiết bị hỗ trợ)
   - [ ] Hiển thị "không được hỗ trợ" nếu thiết bị không có WebAuthn

### 4. ✨ Magic Link (/magic-link)
**Test case:**
1. Truy cập http://localhost:3000/magic-link
2. Nhập email: test@example.com
3. Click "Gửi Magic Link"
4. Kiểm tra:
   - [ ] Hiển thị thông báo thành công
   - [ ] Email được gửi (cần cấu hình RESEND_API_KEY)
   - [ ] Click link trong email để đăng nhập

**Lưu ý:** Cần cấu hình Resend API key để test tính năng này.

### 5. 🔒 Quên mật khẩu (/forgot-password)
**Test case:**
1. Truy cập http://localhost:3000/forgot-password
2. Nhập email: test@example.com
3. Click "Gửi link đặt lại mật khẩu"
4. Kiểm tra:
   - [ ] Hiển thị thông báo thành công
   - [ ] Email được gửi (cần cấu hình RESEND_API_KEY)

### 6. 📊 Dashboard (/dashboard)
**Test case:**
1. Đăng nhập thành công
2. Kiểm tra:
   - [ ] Hiển thị thông tin user
   - [ ] Hiển thị email và role
   - [ ] Hiển thị danh sách tính năng
   - [ ] Nút "Đăng xuất" hoạt động

### 7. 🛡️ Middleware Protection
**Test case:**
1. Chưa đăng nhập, truy cập http://localhost:3000/dashboard
2. Kiểm tra:
   - [ ] Redirect về /login
3. Đã đăng nhập, truy cập http://localhost:3000/login
4. Kiểm tra:
   - [ ] Redirect về /dashboard

## 🐛 Các lỗi đã biết

### TypeScript Diagnostics
- Một số import errors trong development (không ảnh hưởng runtime)
- Các lỗi này sẽ biến mất sau khi chạy `npm install`

### Email Features
- Magic Link và Forgot Password cần cấu hình Resend API key
- Nếu không có API key, tính năng vẫn hoạt động nhưng không gửi email thực

### OAuth
- Cần cấu hình CLIENT_ID và CLIENT_SECRET trong .env.local
- Xem README.md để biết cách cấu hình

### Passkey/WebAuthn
- Chỉ hoạt động trên:
  - Chrome/Edge trên Windows với Windows Hello
  - Safari trên iOS/macOS với FaceID/TouchID
  - Chrome trên Android với fingerprint
- Không hoạt động trên HTTP (chỉ HTTPS hoặc localhost)

## 📝 Checklist tổng quan

### Tính năng hoạt động ✅
- [x] Email + Password authentication
- [x] OAuth providers (Google, GitHub) - cần config
- [x] Magic Link - cần config email
- [x] Passkey/WebAuthn - cần thiết bị hỗ trợ
- [x] Forgot Password - cần config email
- [x] Dark/Light mode
- [x] Responsive design
- [x] Form validation
- [x] Loading states
- [x] Error handling
- [x] Route protection
- [x] Glass morphism UI
- [x] Smooth animations

### Cần cấu hình
- [ ] Google OAuth credentials
- [ ] GitHub OAuth credentials
- [ ] Resend API key cho email
- [ ] Production database (PostgreSQL/MySQL)

## 🔧 Cấu hình cần thiết

### .env.local
```env
# NextAuth
NEXTAUTH_SECRET=your-secret-key-here
NEXTAUTH_URL=http://localhost:3000

# Database
DATABASE_URL="file:./dev.db"

# OAuth (optional)
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
GITHUB_CLIENT_ID=your-github-client-id
GITHUB_CLIENT_SECRET=your-github-client-secret

# Email (optional)
RESEND_API_KEY=your-resend-api-key
FROM_EMAIL=noreply@yourdomain.com
```

## 🎯 Test Priority

### High Priority (Core Features)
1. ✅ Email + Password login/register
2. ✅ Dashboard access after login
3. ✅ Logout functionality
4. ✅ Route protection

### Medium Priority (Enhanced Features)
1. ⚠️ OAuth login (cần config)
2. ⚠️ Magic Link (cần config)
3. ⚠️ Forgot Password (cần config)

### Low Priority (Advanced Features)
1. 🔄 Passkey/WebAuthn (cần thiết bị)
2. 🔄 2FA/TOTP (chưa implement)

## 📊 Test Results

Ghi chú kết quả test của bạn ở đây:

- [ ] Tất cả tính năng core hoạt động
- [ ] UI/UX mượt mà
- [ ] Không có lỗi console
- [ ] Responsive trên mobile
- [ ] Dark mode hoạt động tốt