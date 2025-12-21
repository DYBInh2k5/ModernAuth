import React from "react"
import { ForgotPasswordForm } from "@/components/auth/forgot-password-form"

export default function ForgotPasswordPage() {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-white mb-2">
          Quên mật khẩu?
        </h2>
        <p className="text-white/80">
          Nhập email để nhận link đặt lại mật khẩu
        </p>
      </div>

      <ForgotPasswordForm />
    </div>
  )
}