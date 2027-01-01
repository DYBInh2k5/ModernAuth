"use client"

import { useState } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { Building2, KeyRound, Lock, Mail, Phone, QrCode, Sparkles } from "lucide-react"
import { LoginForm } from "@/components/auth/login-form"
import { OtpLoginForm } from "@/components/auth/otp-login-form"
import { PhoneLoginForm } from "@/components/auth/phone-login-form"
import { SsoLoginForm } from "@/components/auth/sso-login-form"
import { QrLoginPanel } from "@/components/auth/qr-login-panel"
import { OAuthButtons } from "@/components/auth/oauth-buttons"
import { PasskeyButton } from "@/components/auth/passkey-button"
import { useAuthTheme } from "@/components/auth/auth-theme-context"

type LoginMethod = "password" | "otp" | "phone" | "sso" | "qr"

const TABS: { id: LoginMethod; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "password", label: "Mật khẩu", icon: Lock },
  { id: "otp", label: "OTP", icon: Mail },
  { id: "phone", label: "SMS", icon: Phone },
  { id: "sso", label: "SSO", icon: Building2 },
  { id: "qr", label: "QR", icon: QrCode },
]

export default function LoginPage() {
  const [method, setMethod] = useState<LoginMethod>("password")
  const { preset } = useAuthTheme()

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ring-1 ${preset.iconBg}`}>
            <KeyRound className="h-6 w-6" />
          </div>
          <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${preset.badgeClass}`}>
            {preset.name}
          </span>
        </div>

        <h1 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-white pt-1">
          Chào mừng trở lại
        </h1>
        <p className="text-sm text-neutral-500 dark:text-neutral-400">
          5 phương thức xác thực linh hoạt — chọn cách bạn muốn đăng nhập.
        </p>
      </div>

      {/* Multi-method 5-Tab Bar */}
      <div className="grid grid-cols-5 gap-1 rounded-xl bg-neutral-100 dark:bg-neutral-800/70 p-1">
        {TABS.map((tab) => {
          const Icon = tab.icon
          const active = method === tab.id
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setMethod(tab.id)}
              className={`relative flex flex-col sm:flex-row items-center justify-center gap-1 rounded-lg py-2 px-1 text-[11px] font-semibold transition-colors ${
                active
                  ? "text-neutral-900 dark:text-white"
                  : "text-neutral-500 dark:text-neutral-400 hover:text-neutral-800 dark:hover:text-neutral-200"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="loginMethodTab"
                  transition={{ type: "spring", stiffness: 450, damping: 32 }}
                  className="absolute inset-0 rounded-lg bg-white dark:bg-neutral-900 shadow-sm"
                />
              )}
              <Icon className="relative z-10 h-3.5 w-3.5" />
              <span className="relative z-10">{tab.label}</span>
            </button>
          )
        })}
      </div>

      {/* Active Method Panel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={method}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.18 }}
        >
          {method === "password" && <LoginForm />}
          {method === "otp" && <OtpLoginForm />}
          {method === "phone" && <PhoneLoginForm />}
          {method === "sso" && <SsoLoginForm />}
          {method === "qr" && <QrLoginPanel />}
        </motion.div>
      </AnimatePresence>

      {/* Divider */}
      <div className="relative flex items-center">
        <div className="flex-grow border-t border-neutral-200 dark:border-neutral-800" />
        <span className="mx-3 text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
          Hoặc tiếp tục với
        </span>
        <div className="flex-grow border-t border-neutral-200 dark:border-neutral-800" />
      </div>

      {/* OAuth & Passkey & Magic Link */}
      <div className="space-y-2.5">
        <OAuthButtons />
        <PasskeyButton />
        <Link
          href="/magic-link"
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-neutral-300 dark:border-neutral-700 py-2.5 px-4 text-xs font-semibold text-neutral-700 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-800/60 transition-colors"
        >
          <Sparkles className="h-3.5 w-3.5 text-amber-500" />
          Đăng nhập nhanh bằng Magic Link
        </Link>
      </div>

      {/* Footer */}
      <p className="text-center text-xs text-neutral-500 dark:text-neutral-400 pt-1">
        Chưa có tài khoản?{" "}
        <Link
          href="/register"
          className="font-semibold text-neutral-900 dark:text-white hover:underline"
        >
          Đăng ký miễn phí
        </Link>
      </p>
    </div>
  )
}
