"use client"

import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import { BrandLogo } from "@/components/brand-logo"
import {
  ArrowLeft,
  CheckCircle2,
  Columns,
  Fingerprint,
  KeyRound,
  LayoutGrid,
  QrCode,
  ShieldCheck,
  Sparkles,
  Square,
} from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"
import {
  AUTH_THEMES,
  AuthLayoutMode,
  AuthThemeId,
  AuthThemeProvider,
  useAuthTheme,
} from "@/components/auth/auth-theme-context"

const SHOWCASE_FEATURES = [
  {
    icon: Fingerprint,
    title: "Passkey & Sinh trắc học",
    desc: "Xác thực WebAuthn không mật khẩu với Touch ID / Face ID.",
  },
  {
    icon: QrCode,
    title: "QR Code, SMS & Email OTP",
    desc: "Quét mã từ thiết bị tin cậy hoặc mã xác thực 6 số tức thì.",
  },
  {
    icon: Sparkles,
    title: "Enterprise SSO & Magic Link",
    desc: "Đăng nhập một chạm qua SAML SSO, Google, GitHub, Discord & Apple.",
  },
]

const LAYOUT_OPTIONS: { id: AuthLayoutMode; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "split", label: "Split", icon: Columns },
  { id: "aurora", label: "Aurora", icon: Square },
  { id: "bento", label: "Minimal", icon: LayoutGrid },
]

function AuthShell({ children }: { children: React.ReactNode }) {
  const { themeId, preset, setThemeId, layoutMode, setLayoutMode } = useAuthTheme()

  const isSplit = layoutMode === "split"
  const isAurora = layoutMode === "aurora"

  return (
    <div className="min-h-screen w-full flex bg-slate-50 dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 relative overflow-hidden">
      {/* Left Showcase Panel (Only in Split mode on Desktop) */}
      {isSplit && (
        <div className="hidden lg:flex lg:w-[46%] xl:w-[48%] relative flex-col justify-between p-10 xl:p-14 bg-neutral-950 text-white overflow-hidden border-r border-white/10">
          <Image
            src="/images/auth-hero-3d.jpg"
            alt="ModernAuth 3D Security"
            fill
            className="object-cover opacity-35 scale-105 pointer-events-none select-none"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-neutral-950/85 via-neutral-950/65 to-neutral-950/90 pointer-events-none" />
          <div className={`absolute -top-24 -left-24 h-96 w-96 rounded-full blur-[120px] transition-colors duration-700 ${preset.orbPrimary}`} />
          <div className={`absolute bottom-10 -right-24 h-96 w-96 rounded-full blur-[120px] transition-colors duration-700 ${preset.orbSecondary}`} />
          <div className="absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none" />

          <div className="relative z-10 flex items-center justify-between">
            <Link href="/" className="group transition-transform hover:scale-[1.02]">
              <BrandLogo size="lg" subtitle="Enterprise Identity" textClassName="text-white" />
            </Link>

            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-neutral-300 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              Zero-Trust Ready
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="relative z-10 my-auto space-y-8"
          >
            <div className="space-y-4">
              <h2 className="text-4xl xl:text-5xl font-bold tracking-tight leading-[1.15]">
                Xác thực{" "}
                <span className={`bg-gradient-to-r ${preset.gradientText} bg-clip-text text-transparent`}>
                  thế hệ mới
                </span>
                <br />
                cho ứng dụng hiện đại.
              </h2>
              <p className="text-neutral-400 text-base leading-relaxed max-w-md">
                Trải nghiệm đăng nhập mượt mà, bảo mật chuẩn doanh nghiệp với đa dạng phương thức xác thực và giao diện tùy biến linh hoạt.
              </p>
            </div>

            <div className="space-y-4">
              {SHOWCASE_FEATURES.map((item) => {
                const Icon = item.icon
                return (
                  <div
                    key={item.title}
                    className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur-md hover:bg-white/[0.06] transition-colors"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-white">{item.title}</h3>
                      <p className="text-xs text-neutral-400 mt-0.5 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </motion.div>

          <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-6 text-xs text-neutral-400">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              <span>Mã hóa bcrypt + JWT + WebAuthn</span>
            </div>
            <div className="flex items-center gap-1.5">
              <KeyRound className="h-3.5 w-3.5" />
              <span>NextAuth v4</span>
            </div>
          </div>
        </div>
      )}

      {/* Right / Full-Screen Interactive Auth Panel */}
      <div className="flex-1 flex flex-col relative min-h-screen overflow-y-auto">
        {/* Background effects */}
        {isAurora && (
          <>
            <div className={`pointer-events-none absolute -top-40 left-1/4 h-[520px] w-[520px] rounded-full blur-[150px] opacity-70 animate-pulse ${preset.orbPrimary}`} />
            <div className={`pointer-events-none absolute -bottom-40 right-1/4 h-[480px] w-[480px] rounded-full blur-[150px] opacity-60 animate-pulse ${preset.orbSecondary}`} />
          </>
        )}
        {!isAurora && (
          <>
            <div className={`pointer-events-none fixed lg:absolute -top-32 right-0 h-80 w-80 rounded-full blur-[120px] opacity-50 transition-colors duration-700 ${preset.orbPrimary}`} />
            <div className={`pointer-events-none fixed lg:absolute bottom-0 left-1/3 h-64 w-64 rounded-full blur-[100px] opacity-40 transition-colors duration-700 ${preset.orbSecondary}`} />
          </>
        )}
        {layoutMode === "bento" && (
          <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-45 dark:opacity-20" />
        )}

        {/* Top Bar */}
        <header className="relative z-20 flex flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-8">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-xl bg-white/80 dark:bg-neutral-900/80 backdrop-blur-md border border-neutral-200 dark:border-neutral-800 px-3 py-2 text-xs font-semibold text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white transition-colors shadow-sm"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Trang chủ</span>
            </Link>
            <Link
              href="/security"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-white/80 dark:bg-neutral-900/80 backdrop-blur-md border border-neutral-200 dark:border-neutral-800 px-3 py-2 text-xs font-semibold text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white transition-colors shadow-sm"
            >
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
              <span>Security Hub</span>
            </Link>
          </div>

          <div className="flex items-center gap-2">
            {/* Layout Mode Switcher */}
            <div className="hidden sm:flex items-center gap-1 rounded-xl bg-white/80 dark:bg-neutral-900/80 backdrop-blur-md border border-neutral-200 dark:border-neutral-800 p-1 shadow-sm">
              {LAYOUT_OPTIONS.map((opt) => {
                const Icon = opt.icon
                const active = layoutMode === opt.id
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setLayoutMode(opt.id)}
                    className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-semibold transition-colors ${
                      active
                        ? "bg-neutral-900 text-white dark:bg-white dark:text-neutral-900"
                        : "text-neutral-500 hover:text-neutral-900 dark:hover:text-white"
                    }`}
                  >
                    <Icon className="h-3 w-3" />
                    <span>{opt.label}</span>
                  </button>
                )
              })}
            </div>

            {/* Live Color Theme Switcher */}
            <div
              className="flex items-center gap-1.5 rounded-xl bg-white/80 dark:bg-neutral-900/80 backdrop-blur-md border border-neutral-200 dark:border-neutral-800 px-2.5 py-2.5 shadow-sm"
              title="Đổi tông màu giao diện"
            >
              {(Object.keys(AUTH_THEMES) as AuthThemeId[]).map((id) => {
                const t = AUTH_THEMES[id]
                const active = themeId === id
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setThemeId(id)}
                    aria-label={`Chọn giao diện ${t.name}`}
                    title={t.name}
                    className={`h-3.5 w-3.5 rounded-full transition-all duration-200 ${t.dotClass} ${
                      active ? "ring-2 ring-offset-2 ring-neutral-900 dark:ring-white dark:ring-offset-neutral-900 scale-110" : "opacity-60 hover:opacity-100 hover:scale-105"
                    }`}
                  />
                )
              })}
            </div>

            <ThemeToggle />
          </div>
        </header>

        {/* Centered Glass Card */}
        <main className="relative z-10 flex-1 flex items-center justify-center px-4 py-6 sm:px-8">
          <motion.div
            key={layoutMode}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className={`w-full max-w-[460px] rounded-3xl border p-6 sm:p-8 shadow-2xl ${
              isAurora
                ? "border-white/40 dark:border-white/15 bg-white/75 dark:bg-neutral-900/70 backdrop-blur-2xl shadow-neutral-900/10 dark:shadow-black/60"
                : "border-neutral-200/80 dark:border-neutral-800/80 bg-white/88 dark:bg-neutral-900/85 backdrop-blur-xl shadow-neutral-900/5 dark:shadow-black/40"
            }`}
          >
            {children}
          </motion.div>
        </main>
      </div>
    </div>
  )
}

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <AuthThemeProvider>
      <AuthShell>{children}</AuthShell>
    </AuthThemeProvider>
  )
}
