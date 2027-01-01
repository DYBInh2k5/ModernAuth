"use client"

import Link from "next/link"
import { UserPlus } from "lucide-react"
import { RegisterForm } from "@/components/auth/register-form"
import { OAuthButtons } from "@/components/auth/oauth-buttons"
import { useAuthTheme } from "@/components/auth/auth-theme-context"

export default function RegisterPage() {
  const { preset } = useAuthTheme()

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ring-1 ${preset.iconBg}`}>
            <UserPlus className="h-6 w-6" />
          </div>
          <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${preset.badgeClass}`}>
            {preset.name}
          </span>
        </div>

        <h1 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-white pt-1">
          Tạo tài khoản mới
        </h1>
        <p className="text-sm text-neutral-500 dark:text-neutral-400">
          Bắt đầu trải nghiệm hệ thống xác thực hiện đại chỉ trong 30 giây.
        </p>
      </div>

      <RegisterForm />

      <div className="relative flex items-center">
        <div className="flex-grow border-t border-neutral-200 dark:border-neutral-800" />
        <span className="mx-3 text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
          Hoặc đăng ký nhanh với
        </span>
        <div className="flex-grow border-t border-neutral-200 dark:border-neutral-800" />
      </div>

      <OAuthButtons />

      <p className="text-center text-xs text-neutral-500 dark:text-neutral-400 pt-1">
        Đã có tài khoản?{" "}
        <Link
          href="/login"
          className="font-semibold text-neutral-900 dark:text-white hover:underline"
        >
          Đăng nhập ngay
        </Link>
      </p>
    </div>
  )
}
