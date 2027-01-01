"use client"

import React, { useState, useTransition } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { ArrowLeft, CheckCircle2, Loader2, Mail } from "lucide-react"
import Link from "next/link"
import { toast } from "sonner"
import { useAuthTheme } from "@/components/auth/auth-theme-context"

const forgotPasswordSchema = z.object({
  email: z.string().email("Email không hợp lệ"),
})

type ForgotPasswordFormValues = z.infer<typeof forgotPasswordSchema>

export function ForgotPasswordForm() {
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState("")
  const [isPending, startTransition] = useTransition()
  const { preset } = useAuthTheme()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
  })

  const onSubmit = (data: ForgotPasswordFormValues) => {
    startTransition(async () => {
      setError("")
      setSuccess(false)

      try {
        const response = await fetch("/api/auth/forgot-password", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: data.email }),
        })

        if (response.ok) {
          setSuccess(true)
          toast.success("Đã gửi hướng dẫn đặt lại mật khẩu!")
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

  if (success) {
    return (
      <div className="text-center space-y-4 py-4 animate-in fade-in zoom-in-95">
        <div className="w-14 h-14 mx-auto bg-emerald-500/10 rounded-2xl flex items-center justify-center text-emerald-500">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <div className="space-y-2">
          <h3 className="text-base font-semibold text-neutral-900 dark:text-white">
            Email đã được gửi!
          </h3>
          <p className="text-neutral-500 dark:text-neutral-400 text-xs leading-relaxed">
            Vui lòng kiểm tra hộp thư đến để đặt lại mật khẩu của bạn.
          </p>
          <div className="pt-2">
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-900 dark:text-white hover:underline"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Quay lại đăng nhập
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="space-y-1.5">
        <label htmlFor="forgot-email" className="text-neutral-800 dark:text-neutral-200 text-sm font-medium">
          Email tài khoản
        </label>
        <div className="relative">
          <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
          <input
            id="forgot-email"
            type="email"
            placeholder="name@company.com"
            className={`form-input pl-10 ${preset.ringClass}`}
            {...register("email")}
          />
        </div>
        {errors.email && (
          <p className="text-red-500 text-xs font-medium">{errors.email.message}</p>
        )}
      </div>

      {error && (
        <div className="bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/60 rounded-xl px-3.5 py-2.5">
          <p className="text-red-600 dark:text-red-400 text-xs font-medium">{error}</p>
        </div>
      )}

      <button
        type="submit"
        disabled={isPending}
        className={`flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r ${preset.buttonGradient} py-3 px-5 text-sm font-semibold text-white shadow-lg transition-all hover:-translate-y-0.5 disabled:opacity-60`}
      >
        {isPending ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Đang gửi yêu cầu...
          </>
        ) : (
          "Gửi link đặt lại mật khẩu"
        )}
      </button>

      <div className="text-center pt-1">
        <Link
          href="/login"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Quay lại đăng nhập
        </Link>
      </div>
    </form>
  )
}
