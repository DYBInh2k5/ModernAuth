"use client"

import Link from "next/link"
import { Sparkles } from "lucide-react"
import { MagicLinkForm } from "@/components/auth/magic-link-form"
import { useAuthTheme } from "@/components/auth/auth-theme-context"

export default function MagicLinkPage() {
  const { preset } = useAuthTheme()

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ring-1 ${preset.iconBg}`}>
            <Sparkles className="h-6 w-6" />
          </div>
          <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${preset.badgeClass}`}>
            Passwordless
          </span>
        </div>

        <h1 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-white pt-1">
          Đăng nhập Magic Link
        </h1>
        <p className="text-sm text-neutral-500 dark:text-neutral-400">
          Không cần nhớ mật khẩu. Nhận liên kết đăng nhập an toàn qua email.
        </p>
      </div>

      <MagicLinkForm />

      <div className="border-t border-neutral-200 dark:border-neutral-800 pt-4 text-center space-y-2">
        <p className="text-neutral-500 dark:text-neutral-400 text-xs">
          Muốn dùng mật khẩu, OTP hoặc QR?{" "}
          <Link
            href="/login"
            className="font-semibold text-neutral-900 dark:text-white hover:underline"
          >
            Quay lại đăng nhập
          </Link>
        </p>
        <p className="text-neutral-500 dark:text-neutral-400 text-xs">
          Chưa có tài khoản?{" "}
          <Link
            href="/register"
            className="font-semibold text-neutral-900 dark:text-white hover:underline"
          >
            Đăng ký ngay
          </Link>
        </p>
      </div>
    </div>
  )
}
