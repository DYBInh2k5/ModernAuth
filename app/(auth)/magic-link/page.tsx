import React from "react"
import Link from "next/link"
import { MagicLinkForm } from "@/components/auth/magic-link-form"

export default function MagicLinkPage() {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-white mb-2">
          Magic Link ✨
        </h2>
        <p className="text-white/80">
          Đăng nhập không cần mật khẩu
        </p>
      </div>

      <MagicLinkForm />

      <div className="text-center space-y-2">
        <p className="text-white/60 text-sm">
          Muốn dùng mật khẩu?{" "}
          <Link
            href="/login"
            className="text-white hover:underline font-medium"
          >
            Đăng nhập thường
          </Link>
        </p>
        
        <p className="text-white/60 text-sm">
          Chưa có tài khoản?{" "}
          <Link
            href="/register"
            className="text-white hover:underline font-medium"
          >
            Đăng ký ngay
          </Link>
        </p>
      </div>
    </div>
  )
}