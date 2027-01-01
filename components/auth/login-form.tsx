"use client"

import { useState, useTransition } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { signIn } from "next-auth/react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Eye, EyeOff, Loader2, Lock, Mail, AlertTriangle } from "lucide-react"
import { toast } from "sonner"
import confetti from "canvas-confetti"
import { useAuthTheme } from "@/components/auth/auth-theme-context"

const loginSchema = z.object({
  email: z.string().email("Email không hợp lệ"),
  password: z.string().min(6, "Mật khẩu phải có ít nhất 6 ký tự"),
})

type LoginFormValues = z.infer<typeof loginSchema>

export function LoginForm() {
  const [showPassword, setShowPassword] = useState(false)
  const [capsLock, setCapsLock] = useState(false)
  const [rememberMe, setRememberMe] = useState(true)
  const [error, setError] = useState("")
  const [isPending, startTransition] = useTransition()
  const router = useRouter()
  const { preset } = useAuthTheme()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  })

  const handleKeyEvent = (e: React.KeyboardEvent<HTMLInputElement>) => {
    setCapsLock(e.getModifierState("CapsLock"))
  }

  const onSubmit = (data: LoginFormValues) => {
    startTransition(async () => {
      setError("")
      try {
        const result = await signIn("credentials", {
          email: data.email,
          password: data.password,
          redirect: false,
        })

        if (result?.error) {
          const msg = "Email hoặc mật khẩu không đúng"
          setError(msg)
          toast.error(msg)
        } else {
          toast.success("Đăng nhập thành công! Đang chuyển hướng...")
          confetti({ particleCount: 50, spread: 60, origin: { y: 0.7 } })
          router.push("/dashboard")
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
      {/* Email Field */}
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
            autoComplete="email"
            {...register("email")}
          />
        </div>
        {errors.email && (
          <p className="text-red-500 text-xs font-medium">{errors.email.message}</p>
        )}
      </div>

      {/* Password Field */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <label className="text-neutral-800 dark:text-neutral-200 text-sm font-medium">
            Mật khẩu
          </label>
          <Link
            className="text-xs font-semibold text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors"
            href="/forgot-password"
          >
            Quên mật khẩu?
          </Link>
        </div>
        <div className="relative">
          <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
          <input
            className={`form-input pl-10 pr-11 ${preset.ringClass}`}
            placeholder="Nhập mật khẩu"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            onKeyUp={handleKeyEvent}
            onKeyDown={handleKeyEvent}
            {...register("password")}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 transition-colors p-1"
            aria-label={showPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
          >
            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>
        {capsLock && (
          <p className="flex items-center gap-1.5 text-amber-600 dark:text-amber-400 text-xs font-medium">
            <AlertTriangle className="h-3.5 w-3.5" />
            Caps Lock đang bật
          </p>
        )}
        {errors.password && (
          <p className="text-red-500 text-xs font-medium">{errors.password.message}</p>
        )}
      </div>

      {/* Remember me */}
      <div className="flex items-center justify-between pt-0.5">
        <label className="inline-flex items-center gap-2 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={rememberMe}
            onChange={(e) => setRememberMe(e.target.checked)}
            className="h-4 w-4 rounded border-neutral-300 dark:border-neutral-700 text-primary focus:ring-primary/30"
          />
          <span className="text-xs text-neutral-600 dark:text-neutral-400">
            Ghi nhớ đăng nhập (30 ngày)
          </span>
        </label>
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/60 rounded-xl px-3.5 py-2.5 animate-in fade-in slide-in-from-top-1">
          <p className="text-red-600 dark:text-red-400 text-xs font-medium">{error}</p>
        </div>
      )}

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isPending}
        className={`flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r ${preset.buttonGradient} py-3 px-5 text-sm font-semibold text-white shadow-lg transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none`}
      >
        {isPending ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Đang xác thực...
          </>
        ) : (
          "Đăng nhập"
        )}
      </button>
    </form>
  )
}
