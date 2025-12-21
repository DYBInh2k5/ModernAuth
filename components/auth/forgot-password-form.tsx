"use client"

import React, { useState, useTransition } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Mail, ArrowLeft } from "lucide-react"
import Link from "next/link"

const forgotPasswordSchema = z.object({
  email: z.string().email("Email không hợp lệ"),
})

type ForgotPasswordForm = z.infer<typeof forgotPasswordSchema>

export function ForgotPasswordForm() {
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState("")
  const [isPending, startTransition] = useTransition()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordForm>({
    resolver: zodResolver(forgotPasswordSchema),
  })

  const onSubmit = (data: ForgotPasswordForm) => {
    startTransition(async () => {
      setError("")
      setSuccess(false)
      
      try {
        const response = await fetch("/api/auth/forgot-password", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email: data.email }),
        })

        if (response.ok) {
          setSuccess(true)
        } else {
          const errorData = await response.json()
          setError(errorData.message || "Có lỗi xảy ra")
        }
      } catch (error) {
        setError("Có lỗi xảy ra, vui lòng thử lại")
      }
    })
  }

  if (success) {
    return (
      <div className="text-center space-y-4">
        <div className="w-16 h-16 mx-auto bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center">
          <Mail className="w-8 h-8 text-blue-600" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-white mb-2">
            Email đã được gửi!
          </h3>
          <p className="text-white/80 text-sm mb-4">
            Kiểm tra email của bạn để đặt lại mật khẩu.
          </p>
          <Link
            href="/login"
            className="inline-flex items-center text-white/80 hover:text-white text-sm"
          >
            <ArrowLeft className="w-4 h-4 mr-1" />
            Quay lại đăng nhập
          </Link>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="email" className="text-white">
          Email
        </Label>
        <div className="relative">
          <Mail className="absolute left-3 top-3 h-4 w-4 text-white/60" />
          <Input
            id="email"
            type="email"
            placeholder="your@email.com"
            className="pl-10 bg-white/10 border-white/20 text-white placeholder:text-white/60"
            {...register("email")}
          />
        </div>
        {errors.email && (
          <p className="text-red-300 text-sm">{errors.email.message}</p>
        )}
      </div>

      {error && (
        <div className="bg-red-500/20 border border-red-500/30 rounded-md p-3">
          <p className="text-red-300 text-sm">{error}</p>
        </div>
      )}

      <Button
        type="submit"
        className="w-full bg-white text-gray-900 hover:bg-white/90"
        disabled={isPending}
      >
        {isPending ? "Đang gửi..." : "Gửi link đặt lại mật khẩu"}
      </Button>

      <div className="text-center">
        <Link
          href="/login"
          className="inline-flex items-center text-white/80 hover:text-white text-sm"
        >
          <ArrowLeft className="w-4 h-4 mr-1" />
          Quay lại đăng nhập
        </Link>
      </div>
    </form>
  )
}