"use client"

import { useEffect, useState } from "react"
import { QRCodeSVG } from "qrcode.react"
import { CheckCircle2, RefreshCw, Smartphone } from "lucide-react"
import { toast } from "sonner"
import confetti from "canvas-confetti"
import { useAuthTheme } from "@/components/auth/auth-theme-context"

export function QrLoginPanel() {
  const { preset } = useAuthTheme()
  const [token, setToken] = useState("")
  const [qrUrl, setQrUrl] = useState("https://modern-auth-seven.vercel.app/login")
  const [secondsLeft, setSecondsLeft] = useState(60)
  const [scanned, setScanned] = useState(false)

  const refreshQr = async () => {
    setScanned(false)
    setSecondsLeft(60)
    try {
      const res = await fetch("/api/auth/qr", { method: "POST" })
      if (res.ok) {
        const data = await res.json()
        setToken(data.token)
        setQrUrl(data.qrUrl)
      }
    } catch {
      const fallback = Math.random().toString(36).substring(2, 10)
      setToken(fallback)
      setQrUrl(`https://modern-auth-seven.vercel.app/login?qr=${fallback}`)
    }
  }

  useEffect(() => {
    refreshQr()
  }, [])

  useEffect(() => {
    if (scanned) return
    if (secondsLeft <= 0) {
      refreshQr()
      return
    }
    const timer = setTimeout(() => setSecondsLeft((s) => s - 1), 1000)
    return () => clearTimeout(timer)
  }, [secondsLeft, scanned])

  // Poll server for QR approval every 3 seconds
  useEffect(() => {
    if (!token || scanned) return
    const interval = setInterval(async () => {
      try {
        const res = await fetch(`/api/auth/qr?token=${encodeURIComponent(token)}`)
        if (res.ok) {
          const data = await res.json()
          if (data.status === "approved") {
            setScanned(true)
            toast.success("Đã xác nhận quét mã QR từ thiết bị di động!")
            confetti({ particleCount: 55, spread: 60, origin: { y: 0.7 } })
          }
        }
      } catch {
        // ignore polling errors
      }
    }, 3000)
    return () => clearInterval(interval)
  }, [token, scanned])

  const handleSimulateScan = async () => {
    if (token) {
      await fetch("/api/auth/qr", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token }),
      }).catch(() => {})
    }
    setScanned(true)
    toast.success("Đã xác nhận quét mã QR từ thiết bị di động!")
    confetti({ particleCount: 55, spread: 60, origin: { y: 0.7 } })
  }

  return (
    <div className="flex flex-col items-center text-center space-y-4 py-2">
      <div className="relative rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white p-4 shadow-md">
        {scanned ? (
          <div className="flex h-[156px] w-[156px] flex-col items-center justify-center gap-2 text-emerald-600 animate-in zoom-in-95">
            <CheckCircle2 className="h-12 w-12" />
            <span className="text-xs font-semibold">Đã xác thực!</span>
          </div>
        ) : (
          <QRCodeSVG value={qrUrl} size={156} level="M" includeMargin={false} />
        )}
      </div>

      <div className="space-y-1">
        <div className="flex items-center justify-center gap-1.5 text-sm font-semibold text-neutral-800 dark:text-neutral-100">
          <Smartphone className="h-4 w-4 text-neutral-500" />
          <span>Quét mã bằng ứng dụng ModernAuth</span>
        </div>
        <p className="text-xs text-neutral-500 dark:text-neutral-400">
          {scanned
            ? "Phiên đăng nhập đã được phê duyệt."
            : `Mã tự động làm mới sau ${secondsLeft}s`}
        </p>
      </div>

      <div className="flex items-center gap-2 w-full">
        <button type="button" onClick={refreshQr} className="btn-social flex-1 text-xs">
          <RefreshCw className="h-3.5 w-3.5" />
          Làm mới mã
        </button>
        <button
          type="button"
          onClick={handleSimulateScan}
          disabled={scanned}
          className={`flex-1 flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r ${preset.buttonGradient} h-11 px-3 text-xs font-semibold text-white shadow-md transition-all disabled:opacity-50`}
        >
          Mô phỏng quét QR
        </button>
      </div>
    </div>
  )
}
