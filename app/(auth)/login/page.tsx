import Link from "next/link"
import { LoginForm } from "@/components/auth/login-form"
import { OAuthButtons } from "@/components/auth/oauth-buttons"
import { PasskeyButton } from "@/components/auth/passkey-button"

export default function LoginPage() {
  return (
    <>
      {/* Header Section */}
      <div className="mb-8">
        {/* Logo / Icon */}
        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 dark:bg-primary/20 text-primary shadow-sm ring-1 ring-primary/20">
          <span className="material-symbols-outlined text-4xl">lock</span>
        </div>
        
        <h1 className="text-neutral-900 dark:text-white text-3xl font-bold tracking-tight leading-tight">
          Đăng nhập
        </h1>
        <p className="mt-2 text-neutral-500 dark:text-neutral-400 text-base font-normal leading-normal">
          Chào mừng trở lại! Vui lòng nhập thông tin của bạn để tiếp tục.
        </p>
      </div>

      {/* Form Section */}
      <div className="space-y-5">
        <LoginForm />

        {/* Divider */}
        <div className="relative flex items-center py-2">
          <div className="flex-grow border-t border-neutral-300 dark:border-white/10"></div>
          <span className="flex-shrink-0 mx-4 text-xs font-medium text-neutral-400 dark:text-white/40 uppercase">
            Hoặc đăng nhập với
          </span>
          <div className="flex-grow border-t border-neutral-300 dark:border-white/10"></div>
        </div>

        {/* Social Login Buttons */}
        <OAuthButtons />

        {/* Passkey Button */}
        <div className="mt-6 flex justify-center">
          <PasskeyButton />
        </div>

        {/* Magic Link */}
        <Link
          href="/magic-link"
          className="block w-full text-center py-3 px-4 rounded-xl border border-primary/30 bg-primary/5 text-primary hover:bg-primary/10 transition-colors text-sm font-medium"
        >
          ✨ Thử Magic Link (không cần mật khẩu)
        </Link>
      </div>

      {/* Footer */}
      <div className="mt-8 text-center">
        <p className="text-sm text-neutral-500 dark:text-neutral-400">
          Chưa có tài khoản?{" "}
          <Link 
            className="font-bold text-primary hover:text-red-500 transition-colors" 
            href="/register"
          >
            Đăng ký ngay
          </Link>
        </p>
      </div>
    </>
  )
}