import React from "react"
import Link from "next/link"
import Image from "next/image"
import { BrandLogo } from "@/components/brand-logo"
import {
  ArrowRight,
  Building2,
  Fingerprint,
  KeyRound,
  Lock,
  Phone,
  QrCode,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"

const AUTH_METHODS = [
  { icon: Lock, title: "Email & Password", desc: "CapsLock cảnh báo, ghi nhớ phiên & validation chặt chẽ" },
  { icon: Smartphone, title: "Email OTP 6 số", desc: "Tích hợp input-otp mượt mà với bộ đếm gửi lại" },
  { icon: Phone, title: "Phone / SMS OTP", desc: "Chọn mã quốc gia & xác thực SMS 6 chữ số" },
  { icon: Building2, title: "Enterprise SSO", desc: "Tự nhận diện Okta, Entra ID, Google Workspace theo domain" },
  { icon: QrCode, title: "QR Code Login", desc: "Quét mã phiên tự động làm mới mỗi 60 giây" },
  { icon: Fingerprint, title: "Passkey & 2FA TOTP", desc: "WebAuthn sinh trắc học + Google Authenticator QR" },
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 relative overflow-hidden">
      {/* Background Glow */}
      <div className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-red-500/15 blur-[130px]" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-96 w-96 rounded-full bg-indigo-500/10 blur-[130px]" />
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-40 dark:opacity-20" />

      {/* Top Nav */}
      <header className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <BrandLogo size="md" subtitle="Enterprise Identity" />
        <div className="flex items-center gap-2.5">
          <Link
            href="/security"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white/80 dark:bg-neutral-900/80 px-3.5 py-2 text-xs font-semibold text-neutral-700 dark:text-neutral-200 hover:bg-white dark:hover:bg-neutral-800 transition-colors"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
            Security Center
          </Link>
          <Link
            href="/login"
            className="hidden sm:inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-semibold text-neutral-700 dark:text-neutral-200 hover:bg-neutral-200/60 dark:hover:bg-neutral-800/60 transition-colors"
          >
            Đăng nhập
          </Link>
          <ThemeToggle />
        </div>
      </header>

      {/* Hero */}
      <main className="relative z-10 mx-auto max-w-5xl px-6 pt-10 pb-20 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-neutral-200 dark:border-neutral-800 bg-white/80 dark:bg-neutral-900/80 px-3.5 py-1.5 text-xs font-semibold text-neutral-700 dark:text-neutral-300 shadow-sm backdrop-blur-md mb-6">
          <Sparkles className="h-3.5 w-3.5 text-red-500" />
          <span>3 Layout Modes • 4 Color Presets • 5 Phương thức Đăng nhập</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.1] mb-5">
          Hệ thống xác thực{" "}
          <span className="bg-gradient-to-r from-red-500 via-rose-500 to-orange-500 bg-clip-text text-transparent">
            chuyên nghiệp
          </span>
        </h1>
        <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto mb-9 leading-relaxed">
          Tích hợp đầy đủ Email/Password, OTP Email, SMS OTP, Enterprise SSO, QR Code, Passkey WebAuthn, Magic Link, OAuth 2.0 và Security Center (2FA TOTP).
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mb-16">
          <Link
            href="/login"
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-red-500/25 hover:from-red-500 hover:to-rose-500 transition-all hover:-translate-y-0.5"
          >
            Trải nghiệm Đăng nhập
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/security"
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-6 py-3.5 text-sm font-semibold text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/20 transition-all"
          >
            <ShieldCheck className="h-4 w-4" />
            Security & 2FA Center
          </Link>
          <Link
            href="/register"
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white/80 dark:bg-neutral-900/80 px-6 py-3.5 text-sm font-semibold text-neutral-900 dark:text-white backdrop-blur-md hover:bg-white dark:hover:bg-neutral-800 transition-all"
          >
            Tạo tài khoản
          </Link>
        </div>

        {/* Hero 3D Showcase Banner */}
        <div className="relative mx-auto mb-14 max-w-4xl overflow-hidden rounded-3xl border border-neutral-200/80 dark:border-white/10 bg-neutral-950 shadow-2xl">
          <div className="relative h-56 sm:h-72 w-full">
            <Image
              src="/images/auth-hero-3d.jpg"
              alt="ModernAuth 3D Security Platform"
              fill
              className="object-cover opacity-85"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/30 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 text-left">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/30 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300 backdrop-blur-md">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Neon PostgreSQL Connected
                </span>
                <p className="mt-1.5 text-sm sm:text-base font-bold text-white">
                  Kiến trúc xác thực Zero-Trust sẵn sàng cho Production
                </p>
              </div>
              <Link
                href="/login"
                className="rounded-xl bg-white/15 hover:bg-white/25 border border-white/20 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md transition-colors"
              >
                Mở Studio Đăng nhập →
              </Link>
            </div>
          </div>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-left">
          {AUTH_METHODS.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-neutral-200/80 dark:border-neutral-800/80 bg-white/75 dark:bg-neutral-900/75 p-5 backdrop-blur-md shadow-sm hover:shadow-md transition-all"
              >
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-red-500/10 text-red-600 dark:text-red-400">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-sm font-semibold text-neutral-900 dark:text-white mb-1">
                  {item.title}
                </h3>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            )
          })}
        </div>

        {/* Quick Links Bar */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3 text-xs text-neutral-500 dark:text-neutral-400">
          <KeyRound className="h-3.5 w-3.5" />
          <span>Trang tích hợp sẵn:</span>
          <Link href="/login" className="font-semibold text-neutral-800 dark:text-neutral-200 hover:underline">/login</Link>
          <span>•</span>
          <Link href="/register" className="font-semibold text-neutral-800 dark:text-neutral-200 hover:underline">/register</Link>
          <span>•</span>
          <Link href="/magic-link" className="font-semibold text-neutral-800 dark:text-neutral-200 hover:underline">/magic-link</Link>
          <span>•</span>
          <Link href="/forgot-password" className="font-semibold text-neutral-800 dark:text-neutral-200 hover:underline">/forgot-password</Link>
          <span>•</span>
          <Link href="/reset-password" className="font-semibold text-neutral-800 dark:text-neutral-200 hover:underline">/reset-password</Link>
          <span>•</span>
          <Link href="/security" className="font-semibold text-neutral-800 dark:text-neutral-200 hover:underline">/security</Link>
          <span>•</span>
          <Link href="/admin" className="font-semibold text-neutral-800 dark:text-neutral-200 hover:underline">/admin</Link>
          <span>•</span>
          <Link href="/profile" className="font-semibold text-neutral-800 dark:text-neutral-200 hover:underline">/profile</Link>
        </div>
      </main>
    </div>
  )
}
