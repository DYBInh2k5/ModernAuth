"use client"

import { useState, useTransition } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { useRouter } from "next/navigation"

const registerSchema = z.object({
  name: z.string().min(2, "Tên phải có ít nhất 2 ký tự"),
  email: z.string().email("Email không hợp lệ"),
  password: z.string().min(6, "Mật khẩu phải có ít nhất 6 ký tự"),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Mật khẩu xác nhận không khớp",
  path: ["confirmPassword"],
})

type RegisterForm = z.infer<typeof registerSchema>

export function RegisterForm() {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const [isPending, startTransition] = useTransition()
  const router = useRouter()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
  })

  const onSubmit = (data: RegisterForm) => {
    startTransition(async () => {
      setError("")
      setSuccess("")
      
      try {
        const response = await fetch("/api/auth/register", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: data.name,
            email: data.email,
            password: data.password,
          }),
        })

        if (response.ok) {
          setSuccess("Đăng ký thành công! Chuyển hướng đến trang đăng nhập...")
          setTimeout(() => {
            router.push("/login")
          }, 2000)
        } else {
          const errorData = await response.json()
          setError(errorData.message || "Có lỗi xảy ra")
        }
      } catch (error) {
        setError("Có lỗi xảy ra, vui lòng thử lại")
      }
    })
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      {/* Name Field */}
      <div className="flex flex-col gap-2">
        <label className="text-neutral-900 dark:text-white text-sm font-medium leading-normal">
          Họ và tên
        </label>
        <input
          className="form-input"
          placeholder="Nguyễn Văn A"
          type="text"
          {...register("name")}
        />
        {errors.name && (
          <p className="text-red-500 text-sm">{errors.name.message}</p>
        )}
      </div>

      {/* Email Field */}
      <div className="flex flex-col gap-2">
        <label className="text-neutral-900 dark:text-white text-sm font-medium leading-normal">
          Email
        </label>
        <input
          className="form-input"
          placeholder="your@email.com"
          type="email"
          {...register("email")}
        />
        {errors.email && (
          <p className="text-red-500 text-sm">{errors.email.message}</p>
        )}
      </div>

      {/* Password Field */}
      <div className="flex flex-col gap-2">
        <label className="text-neutral-900 dark:text-white text-sm font-medium leading-normal">
          Mật khẩu
        </label>
        <div className="relative flex w-full items-center rounded-xl">
          <input
            className="form-input pr-12"
            placeholder="Nhập mật khẩu"
            type={showPassword ? "text" : "password"}
            {...register("password")}
          />
          <div 
            className="absolute right-0 flex h-full items-center pr-4 text-neutral-400 dark:text-[#c99292] cursor-pointer hover:text-primary transition-colors"
            onClick={() => setShowPassword(!showPassword)}
          >
            <span className="material-symbols-outlined text-2xl">
              {showPassword ? "visibility_off" : "visibility"}
            </span>
          </div>
        </div>
        {errors.password && (
          <p className="text-red-500 text-sm">{errors.password.message}</p>
        )}
      </div>

      {/* Confirm Password Field */}
      <div className="flex flex-col gap-2">
        <label className="text-neutral-900 dark:text-white text-sm font-medium leading-normal">
          Xác nhận mật khẩu
        </label>
        <div className="relative flex w-full items-center rounded-xl">
          <input
            className="form-input pr-12"
            placeholder="Nhập lại mật khẩu"
            type={showConfirmPassword ? "text" : "password"}
            {...register("confirmPassword")}
          />
          <div 
            className="absolute right-0 flex h-full items-center pr-4 text-neutral-400 dark:text-[#c99292] cursor-pointer hover:text-primary transition-colors"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
          >
            <span className="material-symbols-outlined text-2xl">
              {showConfirmPassword ? "visibility_off" : "visibility"}
            </span>
          </div>
        </div>
        {errors.confirmPassword && (
          <p className="text-red-500 text-sm">{errors.confirmPassword.message}</p>
        )}
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-3">
          <p className="text-red-600 dark:text-red-400 text-sm">{error}</p>
        </div>
      )}

      {/* Success Message */}
      {success && (
        <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl p-3">
          <p className="text-green-600 dark:text-green-400 text-sm">{success}</p>
        </div>
      )}

      {/* Register Button */}
      <button
        type="submit"
        className="btn-primary"
        disabled={isPending}
      >
        {isPending ? "Đang đăng ký..." : "Tạo tài khoản"}
      </button>
    </form>
  )
}