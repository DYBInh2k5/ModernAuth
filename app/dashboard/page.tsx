import Link from "next/link"
import Image from "next/image"
import { getServerSession } from "next-auth"
import { redirect } from "next/navigation"
import { Activity, Calendar, CheckCircle2, KeyRound, Mail, Shield, ShieldCheck, User } from "lucide-react"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { SignOutButton } from "@/components/auth/signout-button"
import { BrandLogo } from "@/components/brand-logo"
import { ThemeToggle } from "@/components/theme-toggle"

export default async function DashboardPage() {
  const session = await getServerSession(authOptions)

  if (!session?.user) {
    redirect("/login")
  }

  let recentLogs: { id: string; action: string; detail: string | null; createdAt: Date }[] = []
  try {
    recentLogs = await prisma.auditLog.findMany({
      orderBy: { createdAt: "desc" },
      take: 5,
      select: { id: true, action: true, detail: true, createdAt: true },
    })
  } catch {
    recentLogs = []
  }

  const userRole = (session.user as { role?: string }).role || "user"

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 relative overflow-hidden">
      <div className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-red-500/10 blur-[130px]" />
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-35 dark:opacity-15" />

      <header className="relative z-10 border-b border-neutral-200/80 dark:border-neutral-800/80 bg-white/75 dark:bg-neutral-900/75 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/">
            <BrandLogo size="md" subtitle="User Workspace" />
          </Link>
          <div className="flex items-center gap-2.5">
            <Link
              href="/profile"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-neutral-200 dark:border-neutral-800 px-3 py-2 text-xs font-semibold hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
            >
              <User className="h-3.5 w-3.5 text-red-500" />
              Hồ sơ
            </Link>
            <Link
              href="/security"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-neutral-200 dark:border-neutral-800 px-3 py-2 text-xs font-semibold hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
            >
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
              Security & 2FA
            </Link>
            <Link
              href="/admin"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-neutral-200 dark:border-neutral-800 px-3 py-2 text-xs font-semibold hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
            >
              <Shield className="h-3.5 w-3.5 text-indigo-500" />
              Admin
            </Link>
            <ThemeToggle />
            <SignOutButton />
          </div>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-6xl px-6 py-8 space-y-6">
        {/* Welcome Banner */}
        <div className="rounded-3xl border border-neutral-200/80 dark:border-neutral-800/80 bg-white/85 dark:bg-neutral-900/80 backdrop-blur-xl p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            {session.user.image ? (
              <Image
                src={session.user.image}
                alt={session.user.name || "Avatar"}
                width={56}
                height={56}
                unoptimized
                className="h-14 w-14 rounded-2xl border border-neutral-200 dark:border-neutral-700 object-cover"
              />
            ) : (
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-500/10 text-red-600 dark:text-red-400">
                <User className="h-7 w-7" />
              </div>
            )}
            <div>
              <h1 className="text-xl sm:text-2xl font-bold">
                Xin chào, {session.user.name || session.user.email}!
              </h1>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 flex items-center gap-2 mt-0.5">
                <Mail className="h-3.5 w-3.5" />
                {session.user.email}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Phiên hợp lệ
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-neutral-200 dark:border-neutral-700 px-3 py-1 text-xs font-semibold uppercase">
              {userRole}
            </span>
          </div>
        </div>

        {/* Status Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="rounded-2xl border border-neutral-200/80 dark:border-neutral-800/80 bg-white/85 dark:bg-neutral-900/80 p-5 shadow-sm">
            <div className="flex items-center justify-between text-xs text-neutral-500 mb-2">
              <span>Cơ sở dữ liệu</span>
              <KeyRound className="h-4 w-4 text-emerald-500" />
            </div>
            <div className="text-xl font-bold text-emerald-600 dark:text-emerald-400">Neon Postgres</div>
            <p className="text-xs text-neutral-500 mt-1">Đã kết nối & đồng bộ Prisma</p>
          </div>

          <div className="rounded-2xl border border-neutral-200/80 dark:border-neutral-800/80 bg-white/85 dark:bg-neutral-900/80 p-5 shadow-sm">
            <div className="flex items-center justify-between text-xs text-neutral-500 mb-2">
              <span>Xác thực OAuth</span>
              <Calendar className="h-4 w-4 text-indigo-500" />
            </div>
            <div className="text-xl font-bold">Google & GitHub</div>
            <p className="text-xs text-neutral-500 mt-1">Sẵn sàng đăng nhập một chạm</p>
          </div>

          <div className="rounded-2xl border border-neutral-200/80 dark:border-neutral-800/80 bg-white/85 dark:bg-neutral-900/80 p-5 shadow-sm">
            <div className="flex items-center justify-between text-xs text-neutral-500 mb-2">
              <span>Trung tâm bảo mật</span>
              <ShieldCheck className="h-4 w-4 text-rose-500" />
            </div>
            <Link href="/security" className="text-xl font-bold hover:underline block">
              2FA / Passkey →
            </Link>
            <p className="text-xs text-neutral-500 mt-1">Cấu hình TOTP & thiết bị</p>
          </div>
        </div>

        {/* Audit Logs from Neon */}
        <div className="rounded-3xl border border-neutral-200/80 dark:border-neutral-800/80 bg-white/85 dark:bg-neutral-900/80 backdrop-blur-xl p-6 shadow-sm space-y-4">
          <div className="flex items-center gap-2">
            <Activity className="h-4 w-4 text-rose-500" />
            <h2 className="text-sm font-bold">Nhật ký hệ thống (Neon PostgreSQL)</h2>
          </div>
          {recentLogs.length === 0 ? (
            <p className="text-xs text-neutral-500">Chưa có bản ghi Audit Log nào trong cơ sở dữ liệu.</p>
          ) : (
            <div className="space-y-2">
              {recentLogs.map((log) => (
                <div
                  key={log.id}
                  className="flex items-center justify-between rounded-xl border border-neutral-200/70 dark:border-neutral-800/70 bg-neutral-50/70 dark:bg-neutral-950/60 px-4 py-2.5 text-xs"
                >
                  <div>
                    <span className="font-semibold">{log.action}</span>
                    {log.detail && <span className="text-neutral-500 ml-2">• {log.detail}</span>}
                  </div>
                  <span className="text-[11px] text-neutral-400">
                    {new Date(log.createdAt).toLocaleString("vi-VN")}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
