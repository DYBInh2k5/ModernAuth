"use client"

import { useEffect, useState } from "react"
import { OTPInput, SlotProps } from "input-otp"
import { ArrowLeft, CheckCircle2, Loader2, Phone, ShieldCheck } from "lucide-react"
import { toast } from "sonner"
import confetti from "canvas-confetti"
import { useAuthTheme } from "@/components/auth/auth-theme-context"
import { cn } from "@/lib/utils"

const COUNTRY_CODES = [
  { code: "+84", label: "🇻🇳 +84" },
  { code: "+1", label: "🇺🇸 +1" },
  { code: "+81", label: "🇯🇵 +81" },
  { code: "+82", label: "🇰🇷 +82" },
  { code: "+65", label: "🇸🇬 +65" },
]

function SmsSlot(props: SlotProps) {
  return (
    <div
      className={cn(
        "relative flex h-12 w-10 sm:w-11 items-center justify-center rounded-xl border text-lg font-bold transition-all duration-150",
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

export function PhoneLoginForm() {
  const { preset } = useAuthTheme()
  const [countryCode, setCountryCode] = useState("+84")
  const [phone, setPhone] = useState("")
  const [otp, setOtp] = useState("")
  const [step, setStep] = useState<"phone" | "otp" | "verified">("phone")
  const [countdown, setCountdown] = useState(0)
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    if (countdown <= 0) return
    const timer = setTimeout(() => setCountdown((c) => c - 1), 1000)
    return () => clearTimeout(timer)
  }, [countdown])

  const handleSendSms = (e: React.FormEvent) => {
    e.preventDefault()
    const cleaned = phone.replace(/\D/g, "")
    if (cleaned.length < 8) {
      toast.error("Vui lòng nhập số điện thoại hợp lệ")
      return
    }
    setIsLoading(true)
    setTimeout(() => {
      setIsLoading(false)
      setStep("otp")
      setCountdown(60)
      toast.success(`Đã gửi mã SMS đến ${countryCode} ${cleaned}`, {
        description: "Mã demo để kiểm thử: 654321",
      })
    }, 600)
  }

  const handleVerifySms = (code: string) => {
    if (code.length < 6) return
    setIsLoading(true)
    setTimeout(() => {
      setIsLoading(false)
      if (code === "654321") {
        setStep("verified")
        toast.success("Xác thực số điện thoại thành công!")
        confetti({ particleCount: 55, spread: 60, origin: { y: 0.7 } })
      } else {
        toast.error("Mã SMS không đúng (thử 654321)")
      }
    }, 500)
  }

  if (step === "verified") {
    return (
      <div className="py-5 text-center space-y-3 animate-in fade-in zoom-in-95">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-500">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <h3 className="text-base font-semibold text-neutral-900 dark:text-white">
          Đăng nhập SMS thành công!
        </h3>
        <p className="text-xs text-neutral-500 dark:text-neutral-400">
          Số điện thoại <span className="font-semibold text-neutral-800 dark:text-neutral-200">{countryCode} {phone}</span> đã được xác minh.
        </p>
        <button
          type="button"
          onClick={() => {
            setStep("phone")
            setOtp("")
          }}
          className="text-xs font-semibold text-primary hover:underline"
        >
          Thử lại với số khác
        </button>
      </div>
    )
  }

  if (step === "otp") {
    return (
      <div className="space-y-4 animate-in fade-in slide-in-from-right-2">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => setStep("phone")}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-500 hover:text-neutral-900 dark:hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Đổi SĐT
          </button>
          <span className="text-xs font-medium text-neutral-600 dark:text-neutral-300">
            {countryCode} {phone}
          </span>
        </div>

        <div className="text-center space-y-1">
          <p className="text-sm font-medium text-neutral-800 dark:text-neutral-200">
            Nhập mã SMS 6 chữ số
          </p>
          <p className="text-xs text-neutral-500 dark:text-neutral-400">
            Mã demo: <code className="rounded bg-neutral-100 dark:bg-neutral-800 px-1.5 py-0.5 font-mono font-semibold">654321</code>
          </p>
        </div>

        <div className="flex justify-center">
          <OTPInput
            maxLength={6}
            value={otp}
            onChange={(val) => {
              setOtp(val)
              if (val.length === 6) handleVerifySms(val)
            }}
            render={({ slots }) => (
              <div className="flex items-center gap-1.5 sm:gap-2">
                {slots.slice(0, 3).map((slot, idx) => (
                  <SmsSlot key={idx} {...slot} />
                ))}
                <span className="text-neutral-400 font-bold">-</span>
                {slots.slice(3).map((slot, idx) => (
                  <SmsSlot key={idx + 3} {...slot} />
                ))}
              </div>
            )}
          />
        </div>

        <button
          type="button"
          disabled={isLoading || otp.length < 6}
          onClick={() => handleVerifySms(otp)}
          className={`flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r ${preset.buttonGradient} py-3 px-5 text-sm font-semibold text-white shadow-lg transition-all disabled:opacity-50`}
        >
          {isLoading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Đang xác minh...
            </>
          ) : (
            <>
              <ShieldCheck className="h-4 w-4" />
              Xác nhận mã SMS
            </>
          )}
        </button>

        <div className="text-center">
          {countdown > 0 ? (
            <p className="text-xs text-neutral-500">
              Gửi lại SMS sau <span className="font-semibold">{countdown}s</span>
            </p>
          ) : (
            <button
              type="button"
              onClick={() => {
                setCountdown(60)
                toast.success("Đã gửi lại mã SMS (654321)")
              }}
              className="text-xs font-semibold text-primary hover:underline"
            >
              Gửi lại mã SMS
            </button>
          )}
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={handleSendSms} className="space-y-4">
      <div className="space-y-1.5">
        <label className="text-neutral-800 dark:text-neutral-200 text-sm font-medium">
          Số điện thoại
        </label>
        <div className="flex gap-2">
          <select
            value={countryCode}
            onChange={(e) => setCountryCode(e.target.value)}
            className="h-12 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white/80 dark:bg-neutral-900/70 px-2.5 text-sm font-medium text-neutral-900 dark:text-neutral-100 focus:outline-none focus:border-primary"
          >
            {COUNTRY_CODES.map((c) => (
              <option key={c.code} value={c.code}>
                {c.label}
              </option>
            ))}
          </select>
          <div className="relative flex-1">
            <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="0912 345 678"
              className={`form-input pl-10 ${preset.ringClass}`}
              required
            />
          </div>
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
            Đang gửi SMS...
          </>
        ) : (
          "Nhận mã xác thực SMS"
        )}
      </button>
    </form>
  )
}
