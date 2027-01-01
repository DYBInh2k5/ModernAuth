"use client"

import { KeySquare } from "lucide-react"
import { ForgotPasswordForm } from "@/components/auth/forgot-password-form"
import { useAuthTheme } from "@/components/auth/auth-theme-context"

export default function ForgotPasswordPage() {
  const { preset } = useAuthTheme()

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ring-1 ${preset.iconBg}`}>
          <KeySquare className="h-6 w-6" />
        </div>

        <h1 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-white pt-1">
          Quên mật khẩu?
        </h1>
        <p className="text-sm text-neutral-500 dark:text-neutral-400">
          Nhập email đã đăng ký, chúng tôi sẽ gửi liên kết khôi phục mật khẩu ngay cho bạn.
        </p>
      </div>

      <ForgotPasswordForm />
    </div>
  )
}
