import Link from "next/link"
import { RegisterForm } from "@/components/auth/register-form"
import { OAuthButtons } from "@/components/auth/oauth-buttons"

export default function RegisterPage() {
  return (
    <>
      {/* Header Section */}
      <div className="mb-8">
        {/* Logo / Icon */}
        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 dark:bg-primary/20 text-primary shadow-sm ring-1 ring-primary/20">
          <span className="material-symbols-outlined text-4xl">person_add</span>
        </div>
        
        <h1 className="text-neutral-900 dark:text-white text-3xl font-bold tracking-tight leading-tight">
          Tạo tài khoản
        </h1>
        <p className="mt-2 text-neutral-500 dark:text-neutral-400 text-base font-normal leading-normal">
          Đăng ký để bắt đầu sử dụng dịch vụ của chúng tôi.
        </p>
      </div>

      {/* Form Section */}
      <div className="space-y-5">
        <RegisterForm />

        {/* Divider */}
        <div className="relative flex items-center py-2">
          <div className="flex-grow border-t border-neutral-300 dark:border-white/10"></div>
          <span className="flex-shrink-0 mx-4 text-xs font-medium text-neutral-400 dark:text-white/40 uppercase">
            Hoặc đăng ký với
          </span>
          <div className="flex-grow border-t border-neutral-300 dark:border-white/10"></div>
        </div>

        {/* Social Login Buttons */}
        <OAuthButtons />
      </div>

      {/* Footer */}
      <div className="mt-8 text-center">
        <p className="text-sm text-neutral-500 dark:text-neutral-400">
          Đã có tài khoản?{" "}
          <Link 
            className="font-bold text-primary hover:text-red-500 transition-colors" 
            href="/login"
          >
            Đăng nhập ngay
          </Link>
        </p>
      </div>
    </>
  )
}