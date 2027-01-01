"use client"

import { useMemo, useState, useTransition } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { useRouter } from "next/navigation"
import { Check, Eye, EyeOff, Loader2, Lock, Mail, User } from "lucide-react"
import { toast } from "sonner"
import confetti from "canvas-confetti"
import { useAuthTheme } from "@/components/auth/auth-theme-context"
import { TurnstileWidget } from "@/components/auth/turnstile-widget"

const registerSchema = z
  .object({
    name: z.string().min(2, "Tên phải có ít nhất 2 ký tự"),
    email: z.string().email("Email không hợp lệ"),
    password: z.string().min(6, "Mật khẩu phải có ít nhất 6 ký tự"),
    confirmPassword: z.string(),
    acceptTerms: z.boolean().refine((v) => v === true, {
      message: "Vui lòng đồng ý với điều khoản sử dụng",
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Mật khẩu xác nhận không khớp",
    path: ["confirmPassword"],
  })

type RegisterFormValues = z.infer<typeof registerSchema>

export function RegisterForm() {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [error, setError] = useState("")
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null)
  const [isPending, startTransition] = useTransition()
  const router = useRouter()
  const { preset } = useAuthTheme()

  const {
    register,
    watch,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { acceptTerms: true },
  })

  const passwordValue = watch("password") || ""

  const strength = useMemo(() => {
    const checks = [
      { label: "Ít nhất 8 ký tự", ok: passwordValue.length >= 8 },
      { label: "Chữ hoa (A-Z)", ok: /[A-Z]/.test(passwordValue) },
      { label: "Số (0-9)", ok: /[0-9]/.test(passwordValue) },
      { label: "Ký tự đặc biệt", ok: /[^A-Za-z0-9]/.test(passwordValue) },
    ]
    const score = checks.filter((c) => c.ok).length
    const labels = ["Rất yếu", "Yếu", "Trung bình", "Khá mạnh", "Rất mạnh"]
    const colors = ["bg-red-500", "bg-orange-500", "bg-amber-500", "bg-lime-500", "bg-emerald-500"]
    return { checks, score, label: labels[score], color: colors[score] }
  }, [passwordValue])

  const onSubmit = (data: RegisterFormValues) => {
    startTransition(async () => {
      setError("")
      try {
        const response = await fetch("/api/auth/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: data.name,
            email: data.email,
            password: data.password,
            turnstileToken: turnstileToken ?? undefined,
          }),
        })

        if (response.ok) {
          toast.success("Đăng ký thành công! Đang chuyển đến trang đăng nhập...")
          confetti({ particleCount: 70, spread: 70, origin: { y: 0.65 } })
          setTimeout(() => {
            router.push("/login")
          }, 1400)
        } else {
          const errorData = await response.json()
          const msg = errorData.message || "Có lỗi xảy ra"
          setError(msg)
          toast.error(msg)
        }
      } catch {
        const msg = "Có lỗi xảy ra, vui lòng thử lại"
        setError(msg)
        toast.error(msg)
      }
    })
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {/* Name */}
      <div className="space-y-1.5">
        <label className="text-neutral-800 dark:text-neutral-200 text-sm font-medium">
          Họ và tên
        </label>
        <div className="relative">
          <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
          <input
            className={`form-input pl-10 ${preset.ringClass}`}
            placeholder="Nguyễn Văn A"
            type="text"
            {...register("name")}
          />
        </div>
        {errors.name && <p className="text-red-500 text-xs font-medium">{errors.name.message}</p>}
      </div>

      {/* Email */}
      <div className="space-y-1.5">
        <label className="text-neutral-800 dark:text-neutral-200 text-sm font-medium">
          Email
        </label>
        <div className="relative">
          <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
          <input
            className={`form-input pl-10 ${preset.ringClass}`}
            placeholder="name@company.com"
            type="email"
            {...register("email")}
          />
        </div>
        {errors.email && <p className="text-red-500 text-xs font-medium">{errors.email.message}</p>}
      </div>

      {/* Password + Strength Meter */}
      <div className="space-y-1.5">
        <label className="text-neutral-800 dark:text-neutral-200 text-sm font-medium">
          Mật khẩu
        </label>
        <div className="relative">
          <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
          <input
            className={`form-input pl-10 pr-11 ${preset.ringClass}`}
            placeholder="Tạo mật khẩu mạnh"
            type={showPassword ? "text" : "password"}
            {...register("password")}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 p-1"
          >
            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>

        {passwordValue.length > 0 && (
          <div className="space-y-2 pt-1">
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-neutral-500 dark:text-neutral-400">Độ mạnh mật khẩu</span>
              <span className="font-semibold text-neutral-800 dark:text-neutral-200">{strength.label}</span>
            </div>
            <div className="grid grid-cols-4 gap-1">
              {[0, 1, 2, 3].map((idx) => (
                <div
                  key={idx}
                  className={`h-1.5 rounded-full transition-colors duration-300 ${
                    idx < strength.score ? strength.color : "bg-neutral-200 dark:bg-neutral-800"
                  }`}
                />
              ))}
            </div>
            <div className="grid grid-cols-2 gap-1 pt-0.5">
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
        {errors.password && <p className="text-red-500 text-xs font-medium">{errors.password.message}</p>}
      </div>

      {/* Confirm Password */}
      <div className="space-y-1.5">
        <label className="text-neutral-800 dark:text-neutral-200 text-sm font-medium">
          Xác nhận mật khẩu
        </label>
        <div className="relative">
          <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
          <input
            className={`form-input pl-10 pr-11 ${preset.ringClass}`}
            placeholder="Nhập lại mật khẩu"
            type={showConfirmPassword ? "text" : "password"}
            {...register("confirmPassword")}
          />
          <button
            type="button"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 p-1"
          >
            {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>
        {errors.confirmPassword && (
          <p className="text-red-500 text-xs font-medium">{errors.confirmPassword.message}</p>
        )}
      </div>

      {/* Terms */}
      <div className="space-y-1">
        <label className="inline-flex items-start gap-2 cursor-pointer select-none">
          <input
            type="checkbox"
            {...register("acceptTerms")}
            className="mt-0.5 h-4 w-4 rounded border-neutral-300 dark:border-neutral-700 text-primary focus:ring-primary/30"
          />
          <span className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
            Tôi đồng ý với Điều khoản dịch vụ và Chính sách bảo mật của ModernAuth.
          </span>
        </label>
        {errors.acceptTerms && (
          <p className="text-red-500 text-xs font-medium">{errors.acceptTerms.message}</p>
        )}
      </div>

      <TurnstileWidget
        onSuccess={(tok) => setTurnstileToken(tok)}
        onExpire={() => setTurnstileToken(null)}
      />

      {error && (
        <div className="bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/60 rounded-xl px-3.5 py-2.5">
          <p className="text-red-600 dark:text-red-400 text-xs font-medium">{error}</p>
        </div>
      )}

      <button
        type="submit"
        disabled={isPending}
        className={`flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r ${preset.buttonGradient} py-3 px-5 text-sm font-semibold text-white shadow-lg transition-all duration-200 hover:-translate-y-0.5 disabled:opacity-60 disabled:transform-none`}
      >
        {isPending ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Đang tạo tài khoản...
          </>
        ) : (
          "Tạo tài khoản"
        )}
      </button>
    </form>
  )
}
