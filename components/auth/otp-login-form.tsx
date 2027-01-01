"use client"

import { useEffect, useState } from "react"
import { OTPInput, SlotProps } from "input-otp"
import { ArrowLeft, CheckCircle2, Loader2, Mail, ShieldCheck } from "lucide-react"
import { toast } from "sonner"
import confetti from "canvas-confetti"
import { useAuthTheme } from "@/components/auth/auth-theme-context"
import { cn } from "@/lib/utils"

function Slot(props: SlotProps) {
  return (
    <div
      className={cn(
        "relative flex h-12 w-11 items-center justify-center rounded-xl border text-lg font-bold transition-all duration-150",
        "bg-white/90 dark:bg-neutral-900/80 border-neutral-200 dark:border-neutral-800 text-neutral-900 dark:text-white",
        props.isActive && "ring-2 ring-primary border-primary scale-105 shadow-md"
      )}
    >
      {props.char !== null && <div>{props.char}</div>}
      {props.hasFakeCaret && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="h-5 w-0.5 animate-pulse bg-primary" />
        </div>
      )}
    </div>
  )
}

export function OtpLoginForm() {
  const { preset } = useAuthTheme()
  const [step, setStep] = useState<"email" | "otp" | "verified">("email")
  const [email, setEmail] = useState("")
  const [otp, setOtp] = useState("")
  const [previewHint, setPreviewHint] = useState("123456")
  const [countdown, setCountdown] = useState(0)
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    if (countdown <= 0) return
    const timer = setTimeout(() => setCountdown((c) => c - 1), 1000)
    return () => clearTimeout(timer)
  }, [countdown])

  const sendOtpRequest = async () => {
    setIsLoading(true)
    try {
      const res = await fetch("/api/auth/otp/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier: email, type: "email" }),
      })
      const data = await res.json()
      if (!res.ok) {
        toast.error(data.message || "Không thể gửi OTP")
        return false
      }
      if (data.previewCode) setPreviewHint(data.previewCode)
      toast.success(data.message || `Đã gửi OTP đến ${email}`, {
        description: data.previewCode ? `Mã kiểm thử: ${data.previewCode}` : undefined,
      })
      return true
    } catch {
      toast.error("Lỗi kết nối máy chủ")
      return false
    } finally {
      setIsLoading(false)
    }
  }

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !email.includes("@")) {
      toast.error("Vui lòng nhập địa chỉ email hợp lệ")
      return
    }
    const ok = await sendOtpRequest()
    if (ok) {
      setStep("otp")
      setCountdown(60)
    }
  }

  const handleVerifyOtp = async (code: string) => {
    if (code.length < 6) return
    setIsLoading(true)
    try {
      const res = await fetch("/api/auth/otp/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier: email, type: "email", code }),
      })
      const data = await res.json()
      if (res.ok && data.verified) {
        setStep("verified")
        toast.success("Xác thực OTP thành công!")
        confetti({ particleCount: 55, spread: 60, origin: { y: 0.7 } })
      } else {
        toast.error(data.message || "Mã OTP không chính xác")
      }
    } catch {
      toast.error("Lỗi xác thực OTP")
    } finally {
      setIsLoading(false)
    }
  }

  if (step === "verified") {
    return (
      <div className="py-6 text-center space-y-3 animate-in fade-in zoom-in-95">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-500">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <h3 className="text-base font-semibold text-neutral-900 dark:text-white">
          Xác thực OTP thành công!
        </h3>
        <p className="text-xs text-neutral-500 dark:text-neutral-400">
          Email <span className="font-medium text-neutral-700 dark:text-neutral-200">{email}</span> đã được xác minh.
        </p>
        <button
          type="button"
          onClick={() => {
            setStep("email")
            setOtp("")
          }}
          className="text-xs font-semibold text-primary hover:underline"
        >
          Thử lại với email khác
        </button>
      </div>
    )
  }

  if (step === "otp") {
    return (
      <div className="space-y-5 animate-in fade-in slide-in-from-right-2">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => setStep("email")}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-500 hover:text-neutral-900 dark:hover:text-white transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Đổi email
          </button>
          <span className="text-xs text-neutral-500 dark:text-neutral-400 truncate max-w-[180px]">
            {email}
          </span>
        </div>

        <div className="text-center space-y-1">
          <p className="text-sm font-medium text-neutral-800 dark:text-neutral-200">
            Nhập mã xác thực 6 chữ số
          </p>
          {previewHint && (
            <p className="text-xs text-neutral-500 dark:text-neutral-400">
              Mã kiểm thử: <code className="rounded bg-neutral-100 dark:bg-neutral-800 px-1.5 py-0.5 font-mono font-semibold">{previewHint}</code>
            </p>
          )}
        </div>

        <div className="flex justify-center">
          <OTPInput
            maxLength={6}
            value={otp}
            onChange={(val) => {
              setOtp(val)
              if (val.length === 6) handleVerifyOtp(val)
            }}
            render={({ slots }) => (
              <div className="flex items-center gap-2">
                {slots.slice(0, 3).map((slot, idx) => (
                  <Slot key={idx} {...slot} />
                ))}
                <span className="text-neutral-400 font-bold">-</span>
                {slots.slice(3).map((slot, idx) => (
                  <Slot key={idx + 3} {...slot} />
                ))}
              </div>
            )}
          />
        </div>

        <button
          type="button"
          disabled={isLoading || otp.length < 6}
          onClick={() => handleVerifyOtp(otp)}
          className={`flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r ${preset.buttonGradient} py-3 px-5 text-sm font-semibold text-white shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed`}
        >
          {isLoading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Đang kiểm tra...
            </>
          ) : (
            <>
              <ShieldCheck className="h-4 w-4" />
              Xác nhận mã OTP
            </>
          )}
        </button>

        <div className="text-center">
          {countdown > 0 ? (
            <p className="text-xs text-neutral-500">
              Gửi lại mã sau <span className="font-semibold">{countdown}s</span>
            </p>
          ) : (
            <button
              type="button"
              onClick={async () => {
                const ok = await sendOtpRequest()
                if (ok) setCountdown(60)
              }}
              className="text-xs font-semibold text-primary hover:underline"
            >
              Gửi lại mã OTP
            </button>
          )}
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={handleSendOtp} className="space-y-4">
      <div className="space-y-1.5">
        <label className="text-neutral-800 dark:text-neutral-200 text-sm font-medium">
          Email nhận mã OTP
        </label>
        <div className="relative">
          <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@company.com"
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
            Đang gửi mã...
          </>
        ) : (
          "Gửi mã OTP 6 số"
        )}
      </button>
    </form>
  )
}
