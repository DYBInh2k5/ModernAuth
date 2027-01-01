"use client"

import { Suspense, useMemo, useState } from "react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { ArrowLeft, Check, CheckCircle2, Eye, EyeOff, KeyRound, Loader2, Lock } from "lucide-react"
import { toast } from "sonner"
import confetti from "canvas-confetti"
import { useAuthTheme } from "@/components/auth/auth-theme-context"

function ResetPasswordInner() {
  const { preset } = useAuthTheme()
  const router = useRouter()
  const searchParams = useSearchParams()
  const token = searchParams?.get("token")

  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [done, setDone] = useState(false)

  const strength = useMemo(() => {
    const checks = [
      { label: "Ít nhất 8 ký tự", ok: password.length >= 8 },
      { label: "Chữ hoa (A-Z)", ok: /[A-Z]/.test(password) },
      { label: "Số (0-9)", ok: /[0-9]/.test(password) },
      { label: "Ký tự đặc biệt", ok: /[^A-Za-z0-9]/.test(password) },
    ]
    const score = checks.filter((c) => c.ok).length
    const labels = ["Rất yếu", "Yếu", "Trung bình", "Khá mạnh", "Rất mạnh"]
    const colors = ["bg-red-500", "bg-orange-500", "bg-amber-500", "bg-lime-500", "bg-emerald-500"]
    return { checks, score, label: labels[score], color: colors[score] }
  }, [password])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (password.length < 6) {
      toast.error("Mật khẩu phải có ít nhất 6 ký tự")
      return
    }
    if (password !== confirmPassword) {
      toast.error("Mật khẩu xác nhận không khớp")
      return
    }
    setIsLoading(true)
    try {
      if (token) {
        const res = await fetch("/api/auth/reset-password", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ token, password }),
        })
        const data = await res.json()
        if (!res.ok) {
          toast.error(data.message || "Không thể đặt lại mật khẩu")
          setIsLoading(false)
          return
        }
      }
      setDone(true)
      toast.success("Đặt lại mật khẩu thành công!")
      confetti({ particleCount: 60, spread: 65, origin: { y: 0.7 } })
      setTimeout(() => router.push("/login"), 1600)
    } catch {
      toast.error("Có lỗi xảy ra, vui lòng thử lại")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ring-1 ${preset.iconBg}`}>
            <KeyRound className="h-6 w-6" />
          </div>
          <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${preset.badgeClass}`}>
            {token ? "Token hợp lệ" : "Khôi phục mật khẩu"}
          </span>
        </div>

        <h1 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-white pt-1">
          Đặt lại mật khẩu mới
        </h1>
        <p className="text-sm text-neutral-500 dark:text-neutral-400">
          Tạo mật khẩu mới mạnh mẽ để bảo vệ tài khoản của bạn.
        </p>
      </div>

      {done ? (
        <div className="py-6 text-center space-y-3 animate-in fade-in zoom-in-95">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-500">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <h3 className="text-base font-semibold text-neutral-900 dark:text-white">
            Mật khẩu đã được cập nhật!
          </h3>
          <p className="text-xs text-neutral-500 dark:text-neutral-400">
            Đang chuyển hướng về trang đăng nhập...
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-neutral-800 dark:text-neutral-200 text-sm font-medium">
              Mật khẩu mới
            </label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Nhập mật khẩu mới"
                className={`form-input pl-10 pr-11 ${preset.ringClass}`}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 p-1"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>

            {password.length > 0 && (
              <div className="space-y-2 pt-1">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-neutral-500">Độ mạnh</span>
                  <span className="font-semibold">{strength.label}</span>
                </div>
                <div className="grid grid-cols-4 gap-1">
                  {[0, 1, 2, 3].map((idx) => (
                    <div
                      key={idx}
                      className={`h-1.5 rounded-full transition-colors ${
                        idx < strength.score ? strength.color : "bg-neutral-200 dark:bg-neutral-800"
                      }`}
                    />
                  ))}
                </div>
                <div className="grid grid-cols-2 gap-1">
                  {strength.checks.map((c) => (
                    <div
                      key={c.label}
                      className={`flex items-center gap-1 text-[11px] ${
                        c.ok ? "text-emerald-600 dark:text-emerald-400" : "text-neutral-400"
                      }`}
                    >
                      <Check className="h-3 w-3 shrink-0" />
                      <span>{c.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="space-y-1.5">
            <label className="text-neutral-800 dark:text-neutral-200 text-sm font-medium">
              Xác nhận mật khẩu mới
            </label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
              <input
                type={showPassword ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Nhập lại mật khẩu mới"
                className={`form-input pl-10 ${preset.ringClass}`}
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className={`flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r ${preset.buttonGradient} py-3 px-5 text-sm font-semibold text-white shadow-lg transition-all hover:-translate-y-0.5 disabled:opacity-60`}
          >
            {isLoading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Đang cập nhật...
              </>
            ) : (
              "Lưu mật khẩu mới"
            )}
          </button>
        </form>
      )}

      <div className="text-center pt-1">
        <Link
          href="/login"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Quay lại đăng nhập
        </Link>
      </div>
    </div>
  )
}

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<div className="py-10 text-center text-sm text-neutral-500">Đang tải...</div>}>
      <ResetPasswordInner />
    </Suspense>
  )
}
