"use client"

import React, { useState, useTransition } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { CheckCircle2, Loader2, Mail, Sparkles } from "lucide-react"
import { toast } from "sonner"
import { useAuthTheme } from "@/components/auth/auth-theme-context"

const magicLinkSchema = z.object({
  email: z.string().email("Email không hợp lệ"),
})

type MagicLinkFormValues = z.infer<typeof magicLinkSchema>

export function MagicLinkForm() {
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState("")
  const [isPending, startTransition] = useTransition()
  const { preset } = useAuthTheme()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<MagicLinkFormValues>({
    resolver: zodResolver(magicLinkSchema),
  })

  const onSubmit = (data: MagicLinkFormValues) => {
    startTransition(async () => {
      setError("")
      setSuccess(false)

      try {
        const response = await fetch("/api/auth/magic-link", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: data.email }),
        })

        if (response.ok) {
          setSuccess(true)
          toast.success("Magic Link đã được gửi đến email của bạn!")
        } else {
          const errorData = await response.json()
          const msg = errorData.message || "Có lỗi xảy ra khi gửi Magic Link"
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
        <div className="space-y-1">
          <h3 className="text-base font-semibold text-neutral-900 dark:text-white">
            Magic Link đã được gửi!
          </h3>
          <p className="text-neutral-500 dark:text-neutral-400 text-xs leading-relaxed">
            Kiểm tra hộp thư đến của bạn và nhấp vào liên kết để đăng nhập tự động.
          </p>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="space-y-1.5">
        <label htmlFor="magic-email" className="text-neutral-800 dark:text-neutral-200 text-sm font-medium">
          Địa chỉ Email
        </label>
        <div className="relative">
          <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
          <input
            id="magic-email"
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
            Đang gửi Magic Link...
          </>
        ) : (
          <>
            <Sparkles className="h-4 w-4" />
            Gửi Magic Link
          </>
        )}
      </button>

      <p className="text-neutral-500 dark:text-neutral-400 text-xs text-center">
        Liên kết đăng nhập một chạm sẽ hết hạn sau 24 giờ.
      </p>
    </form>
  )
}
