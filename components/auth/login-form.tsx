"use client"

import { useState, useTransition } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { signIn } from "next-auth/react"
import { useRouter } from "next/navigation"
import Link from "next/link"

const loginSchema = z.object({
  email: z.string().email("Email không hợp lệ"),
  password: z.string().min(6, "Mật khẩu phải có ít nhất 6 ký tự"),
})

type LoginForm = z.infer<typeof loginSchema>

export function LoginForm() {
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState("")
  const [isPending, startTransition] = useTransition()
  const router = useRouter()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
  })

  const onSubmit = (data: LoginForm) => {
    startTransition(async () => {
      setError("")
      
      try {
        const result = await signIn("credentials", {
          email: data.email,
          password: data.password,
          redirect: false,
        })

        if (result?.error) {
          setError("Email hoặc mật khẩu không đúng")
        } else {
          router.push("/dashboard")
        }
      } catch (error) {
        setError("Có lỗi xảy ra, vui lòng thử lại")
      }
    })
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {/* Email Field */}
      <div className="space-y-2">
        <label className="text-neutral-900 dark:text-white text-sm font-medium leading-normal">
          Email hoặc Tên người dùng
        </label>
        <input
          className="flex w-full resize-none overflow-hidden rounded-xl border border-neutral-300 dark:border-neutral-600 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white focus:border-primary focus:ring-primary h-14 placeholder:text-neutral-400 dark:placeholder:text-neutral-500 p-[15px] text-base font-normal leading-normal transition-colors"
          placeholder="nguoidung@example.com"
          type="email"
          {...register("email")}
        />
        {errors.email && (
          <p className="text-red-500 text-sm">{errors.email.message}</p>
        )}
      </div>

      {/* Password Field */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="text-neutral-900 dark:text-white text-sm font-medium leading-normal">
            Mật khẩu
          </label>
          <Link 
            className="text-primary hover:text-red-500 text-sm font-medium leading-normal transition-colors" 
            href="/forgot-password"
          >
            Quên mật khẩu?
          </Link>
        </div>
        <div className="relative flex w-full items-center rounded-xl">
          <input
            className="flex w-full resize-none overflow-hidden rounded-xl border border-neutral-300 dark:border-neutral-600 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white focus:border-primary focus:ring-primary h-14 placeholder:text-neutral-400 dark:placeholder:text-neutral-500 p-[15px] pr-12 text-base font-normal leading-normal transition-colors"
            placeholder="Nhập mật khẩu"
            type={showPassword ? "text" : "password"}
            {...register("password")}
          />
          <div 
            className="absolute right-0 flex h-full items-center pr-4 text-neutral-400 dark:text-neutral-500 cursor-pointer hover:text-primary transition-colors"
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

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-3">
          <p className="text-red-600 dark:text-red-400 text-sm">{error}</p>
        </div>
      )}

      {/* Login Button */}
      <button
        type="submit"
        className="flex w-full items-center justify-center rounded-xl bg-primary py-4 text-base font-bold text-white shadow-lg shadow-primary/30 transition-all hover:bg-red-600 hover:shadow-primary/50 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 dark:focus:ring-offset-neutral-900"
        disabled={isPending}
      >
        {isPending ? "Đang đăng nhập..." : "Đăng nhập"}
      </button>
    </form>
  )
}