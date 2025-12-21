"use client"

import React, { useState, useTransition } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Mail, Sparkles } from "lucide-react"

const magicLinkSchema = z.object({
  email: z.string().email("Email không hợp lệ"),
})

type MagicLinkForm = z.infer<typeof magicLinkSchema>

export function MagicLinkForm() {
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState("")
  const [isPending, startTransition] = useTransition()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<MagicLinkForm>({
    resolver: zodResolver(magicLinkSchema),
  })

  const onSubmit = (data: MagicLinkForm) => {
    startTransition(async () => {
      setError("")
      setSuccess(false)
      
      try {
        const response = await fetch("/api/auth/magic-link", {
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
          setError(errorData.message || "Có lỗi xảy ra khi gửi Magic Link")
        }
      } catch (error) {
        setError("Có lỗi xảy ra, vui lòng thử lại")
      }
    })
  }

  if (success) {
    return (
      <div className="text-center space-y-4">
        <div className="w-16 h-16 mx-auto bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center">
          <Mail className="w-8 h-8 text-green-600" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-white mb-2">
            Magic Link đã được gửi!
          </h3>
          <p className="text-white/80 text-sm">
            Kiểm tra email của bạn và nhấp vào link để đăng nhập.
          </p>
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
        className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600"
        disabled={isPending}
      >
        <Sparkles className="w-4 h-4 mr-2" />
        {isPending ? "Đang gửi..." : "Gửi Magic Link"}
      </Button>

      <p className="text-white/60 text-xs text-center">
        Magic Link sẽ hết hạn sau 24 giờ
      </p>
    </form>
  )
}