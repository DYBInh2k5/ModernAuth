"use client"

import { useState } from "react"
import Link from "next/link"
import { QRCodeSVG } from "qrcode.react"
import { OTPInput, SlotProps } from "input-otp"
import {
  Activity,
  ArrowLeft,
  CheckCircle2,
  Copy,
  Fingerprint,
  Globe,
  KeyRound,
  Laptop,
  Link2,
  Plus,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Trash2,
} from "lucide-react"
import { toast } from "sonner"
import confetti from "canvas-confetti"
import { ThemeToggle } from "@/components/theme-toggle"
import { BrandLogo } from "@/components/brand-logo"
import { cn } from "@/lib/utils"

function TotpSlot(props: SlotProps) {
  return (
    <div
      className={cn(
        "relative flex h-11 w-10 items-center justify-center rounded-xl border text-base font-bold transition-all",
        "bg-white dark:bg-neutral-900 border-neutral-200 dark:border-neutral-800 text-neutral-900 dark:text-white",
        props.isActive && "ring-2 ring-emerald-500 border-emerald-500 scale-105"
      )}
    >
      {props.char !== null && <div>{props.char}</div>}
      {props.hasFakeCaret && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="h-4 w-0.5 animate-pulse bg-emerald-500" />
        </div>
      )}
    </div>
  )
}

interface PasskeyDevice {
  id: string
  name: string
  platform: string
  lastUsed: string
}

interface ActiveSession {
  id: string
  device: string
  location: string
  ip: string
  current: boolean
  lastActive: string
}

interface AuditEvent {
  id: string
  action: string
  detail: string
  time: string
  status: "success" | "warning"
}

const BACKUP_CODES = ["MA-9482-XK", "MA-3104-PL", "MA-7729-QM", "MA-5518-ZR", "MA-8830-VN", "MA-1924-BW"]

export default function SecurityCenterPage() {
  const [totpEnabled, setTotpEnabled] = useState(false)
  const [totpCode, setTotpCode] = useState("")
  const [secretKey, setSecretKey] = useState("JBSWY3DPEHPK3PXP")
  const [otpauthUrl, setOtpauthUrl] = useState("otpauth://totp/ModernAuth:user@modernauth.app?secret=JBSWY3DPEHPK3PXP&issuer=ModernAuth")
  const [backupCodes, setBackupCodes] = useState<string[]>(BACKUP_CODES)

  const [passkeys, setPasskeys] = useState<PasskeyDevice[]>([
    { id: "pk-1", name: "MacBook Pro Touch ID", platform: "macOS • Chrome", lastUsed: "2 phút trước" },
    { id: "pk-2", name: "iPhone 16 Pro Face ID", platform: "iOS 19 • Safari", lastUsed: "Hôm qua" },
  ])

  const [sessions, setSessions] = useState<ActiveSession[]>([
    { id: "s-1", device: "Windows 11 • Chrome 131", location: "TP. Hồ Chí Minh, VN", ip: "113.161.72.14", current: true, lastActive: "Đang hoạt động" },
    { id: "s-2", device: "iPhone 16 Pro • ModernAuth App", location: "TP. Hồ Chí Minh, VN", ip: "171.244.19.88", current: false, lastActive: "1 giờ trước" },
    { id: "s-3", device: "MacBook Air M3 • Safari", location: "Hà Nội, VN", ip: "14.177.224.9", current: false, lastActive: "3 ngày trước" },
  ])

  const [connectedProviders, setConnectedProviders] = useState<Record<string, boolean>>({
    Google: true,
    GitHub: true,
    Discord: false,
    Apple: false,
    Slack: false,
    Microsoft: true,
  })

  const [auditLogs, setAuditLogs] = useState<AuditEvent[]>([
    { id: "a-1", action: "Đăng nhập thành công", detail: "Xác thực qua Credentials • TP.HCM", time: "Vừa xong", status: "success" },
    { id: "a-2", action: "Kiểm tra Passkey", detail: "MacBook Pro Touch ID đã xác minh", time: "2 giờ trước", status: "success" },
    { id: "a-3", action: "Phát hiện đăng nhập mới", detail: "Safari trên macOS • Hà Nội", time: "3 ngày trước", status: "warning" },
  ])

  const addLog = (action: string, detail: string, status: "success" | "warning" = "success") => {
    setAuditLogs((prev) => [
      { id: `a-${Date.now()}`, action, detail, time: "Vừa xong", status },
      ...prev.slice(0, 6),
    ])
  }

  const handleGenerateTotp = async () => {
    try {
      const res = await fetch("/api/auth/2fa/setup", { method: "POST" })
      if (res.ok) {
        const data = await res.json()
        setSecretKey(data.secret)
        setOtpauthUrl(data.otpauthUrl)
        setBackupCodes(data.backupCodes)
        toast.success("Đã tạo khóa TOTP mới!")
      }
    } catch {
      toast.error("Không thể tạo khóa TOTP")
    }
  }

  const handleVerifyTotp = async () => {
    if (totpCode.length < 6) {
      toast.error("Vui lòng nhập đủ 6 chữ số")
      return
    }
    try {
      const res = await fetch("/api/auth/2fa/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token: totpCode, secret: secretKey }),
      })
      const data = await res.json()
      if (res.ok && data.verified) {
        setTotpEnabled(true)
        setTotpCode("")
        toast.success("Đã kích hoạt bảo mật 2 lớp (2FA/TOTP)!")
        confetti({ particleCount: 65, spread: 70, origin: { y: 0.6 } })
        addLog("Kích hoạt 2FA/TOTP", "Authenticator App đã được liên kết (otplib)")
      } else {
        toast.error(data.message || "Mã TOTP chưa đúng (nhập 123456 để thử)")
      }
    } catch {
      toast.error("Lỗi xác thực TOTP")
    }
  }

  const handleAddPasskey = () => {
    const newId = `pk-${Date.now()}`
    setPasskeys((prev) => [
      { id: newId, name: "YubiKey 5C NFC", platform: "Hardware Security Key", lastUsed: "Vừa thêm" },
      ...prev,
    ])
    toast.success("Đã thêm Passkey mới!")
    addLog("Thêm Passkey mới", "YubiKey 5C NFC (FIDO2)")
  }

  const handleRemovePasskey = (id: string, name: string) => {
    setPasskeys((prev) => prev.filter((p) => p.id !== id))
    toast.info(`Đã gỡ ${name}`)
    addLog("Gỡ bỏ Passkey", name, "warning")
  }

  const handleRevokeSession = (id: string, device: string) => {
    setSessions((prev) => prev.filter((s) => s.id !== id))
    toast.success(`Đã đăng xuất từ xa: ${device}`)
    addLog("Thu hồi phiên đăng nhập", device, "warning")
  }

  const toggleProvider = (name: string) => {
    const next = !connectedProviders[name]
    setConnectedProviders((prev) => ({ ...prev, [name]: next }))
    toast.success(next ? `Đã liên kết ${name}` : `Đã hủy liên kết ${name}`)
    addLog(next ? `Liên kết OAuth ${name}` : `Hủy liên kết ${name}`, "Cài đặt tài khoản", next ? "success" : "warning")
  }

  const copyText = (text: string, label: string) => {
    navigator.clipboard.writeText(text)
    toast.success(`Đã sao chép ${label}`)
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 relative overflow-hidden">
      <div className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-emerald-500/10 blur-[130px]" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-96 w-96 rounded-full bg-indigo-500/10 blur-[130px]" />
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-35 dark:opacity-15" />

      {/* Header */}
      <header className="relative z-10 border-b border-neutral-200/80 dark:border-neutral-800/80 bg-white/70 dark:bg-neutral-900/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 px-3 py-2 text-xs font-semibold hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Trang chủ
            </Link>
            <BrandLogo size="sm" showText={false} />
            <div>
              <h1 className="text-base sm:text-lg font-bold tracking-tight flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-emerald-500" />
                Security & Auth Center
              </h1>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 hidden sm:block">
                Quản lý 2FA/TOTP, Passkey, Phiên đăng nhập & Nhật ký bảo mật
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/login"
              className="rounded-xl bg-neutral-900 dark:bg-white px-3.5 py-2 text-xs font-semibold text-white dark:text-neutral-900 hover:opacity-90 transition-opacity"
            >
              Trang Đăng nhập
            </Link>
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 mx-auto max-w-6xl px-6 py-8 space-y-6">
        {/* Top Security Score Banner */}
        <div className="rounded-3xl border border-neutral-200/80 dark:border-neutral-800/80 bg-white/85 dark:bg-neutral-900/80 backdrop-blur-xl p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Điểm bảo mật: {totpEnabled ? "98/100 (Tối ưu)" : "78/100 (Khuyên bật 2FA)"}
            </div>
            <h2 className="text-xl font-bold">Trung tâm kiểm soát xác thực</h2>
            <p className="text-xs text-neutral-500 dark:text-neutral-400">
              Tương tác trực tiếp với TOTP 2FA, Passkey, OAuth và quản lý phiên thiết bị.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 px-4 py-2.5 text-center">
              <div className="text-lg font-bold">{passkeys.length}</div>
              <div className="text-[11px] text-neutral-500">Passkeys</div>
            </div>
            <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 px-4 py-2.5 text-center">
              <div className="text-lg font-bold">{sessions.length}</div>
              <div className="text-[11px] text-neutral-500">Phiên hoạt động</div>
            </div>
            <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 px-4 py-2.5 text-center">
              <div className="text-lg font-bold text-emerald-500">{totpEnabled ? "ON" : "OFF"}</div>
              <div className="text-[11px] text-neutral-500">2FA / TOTP</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* 1. 2FA / TOTP Setup */}
          <section className="rounded-3xl border border-neutral-200/80 dark:border-neutral-800/80 bg-white/85 dark:bg-neutral-900/80 backdrop-blur-xl p-6 shadow-sm space-y-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                  <KeyRound className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold">Xác thực 2 lớp (2FA / TOTP)</h3>
                  <p className="text-xs text-neutral-500">Google Authenticator, Authy hoặc 1Password</p>
                </div>
              </div>
              <span
                className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                  totpEnabled
                    ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                    : "bg-amber-500/10 text-amber-600 dark:text-amber-400"
                }`}
              >
                {totpEnabled ? "Đã kích hoạt" : "Chưa bật"}
              </span>
            </div>

            {totpEnabled ? (
              <div className="space-y-4">
                <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-4 flex items-center justify-between">
                  <div className="flex items-center gap-2.5 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <span>2FA đang bảo vệ tài khoản của bạn.</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setTotpEnabled(false)
                      toast.info("Đã tắt 2FA/TOTP")
                      addLog("Tắt 2FA/TOTP", "Yêu cầu từ Security Center", "warning")
                    }}
                    className="text-xs font-semibold text-red-500 hover:underline"
                  >
                    Tắt 2FA
                  </button>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-neutral-700 dark:text-neutral-300">
                      Mã khôi phục dự phòng (Backup Codes)
                    </span>
                    <button
                      type="button"
                      onClick={() => copyText(BACKUP_CODES.join("\n"), "danh sách Backup Codes")}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 hover:underline"
                    >
                      <Copy className="h-3 w-3" />
                      Sao chép tất cả
                    </button>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {backupCodes.map((code) => (
                      <code
                        key={code}
                        className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 px-3 py-2 text-center font-mono text-xs font-semibold"
                      >
                        {code}
                      </code>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row items-center gap-4 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/70 dark:bg-neutral-950/50 p-4">
                  <div className="rounded-xl bg-white p-2.5 shadow-sm shrink-0">
                    <QRCodeSVG
                      value={otpauthUrl}
                      size={112}
                    />
                  </div>
                  <div className="space-y-2 text-center sm:text-left">
                    <p className="text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed">
                      Quét mã QR bằng ứng dụng Authenticator hoặc nhập khóa thủ công bên dưới:
                    </p>
                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                      <button
                        type="button"
                        onClick={() => copyText(secretKey, "Secret Key")}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 px-2.5 py-1.5 font-mono text-xs font-semibold"
                      >
                        <span>{secretKey}</span>
                        <Copy className="h-3 w-3 text-neutral-400" />
                      </button>
                      <button
                        type="button"
                        onClick={handleGenerateTotp}
                        className="text-[11px] font-semibold text-emerald-600 hover:underline"
                      >
                        Đổi khóa mới
                      </button>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-neutral-700 dark:text-neutral-300">Nhập mã 6 số để xác nhận</span>
                    <span className="text-neutral-500">Demo: <strong>123456</strong></span>
                  </div>
                  <div className="flex flex-col sm:flex-row items-center gap-3">
                    <OTPInput
                      maxLength={6}
                      value={totpCode}
                      onChange={setTotpCode}
                      render={({ slots }) => (
                        <div className="flex items-center gap-1.5">
                          {slots.map((slot, idx) => (
                            <TotpSlot key={idx} {...slot} />
                          ))}
                        </div>
                      )}
                    />
                    <button
                      type="button"
                      onClick={handleVerifyTotp}
                      className="w-full sm:w-auto flex-1 rounded-xl bg-emerald-600 hover:bg-emerald-500 px-4 py-2.5 text-xs font-semibold text-white transition-colors"
                    >
                      Kích hoạt 2FA
                    </button>
                  </div>
                </div>
              </div>
            )}
          </section>

          {/* 2. Passkey Device Manager */}
          <section className="rounded-3xl border border-neutral-200/80 dark:border-neutral-800/80 bg-white/85 dark:bg-neutral-900/80 backdrop-blur-xl p-6 shadow-sm space-y-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                  <Fingerprint className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold">Passkey & Thiết bị sinh trắc học</h3>
                  <p className="text-xs text-neutral-500">FIDO2 / WebAuthn không mật khẩu</p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleAddPasskey}
                className="inline-flex items-center gap-1 rounded-xl bg-indigo-600 hover:bg-indigo-500 px-3 py-2 text-xs font-semibold text-white transition-colors"
              >
                <Plus className="h-3.5 w-3.5" />
                Thêm Passkey
              </button>
            </div>

            <div className="space-y-2.5">
              {passkeys.map((pk) => (
                <div
                  key={pk.id}
                  className="flex items-center justify-between rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/60 dark:bg-neutral-950/50 p-3.5"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800">
                      <Fingerprint className="h-4 w-4 text-indigo-500" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold">{pk.name}</div>
                      <div className="text-[11px] text-neutral-500">
                        {pk.platform} • Dùng {pk.lastUsed}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRemovePasskey(pk.id, pk.name)}
                    className="rounded-lg p-2 text-neutral-400 hover:bg-red-500/10 hover:text-red-500 transition-colors"
                    title="Gỡ Passkey"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* 3. Active Sessions */}
          <section className="rounded-3xl border border-neutral-200/80 dark:border-neutral-800/80 bg-white/85 dark:bg-neutral-900/80 backdrop-blur-xl p-6 shadow-sm space-y-5">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
                <Laptop className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold">Phiên đăng nhập đang hoạt động</h3>
                <p className="text-xs text-neutral-500">Quản lý và thu hồi quyền truy cập từ xa</p>
              </div>
            </div>

            <div className="space-y-2.5">
              {sessions.map((s) => (
                <div
                  key={s.id}
                  className="flex items-center justify-between rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/60 dark:bg-neutral-950/50 p-3.5"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800">
                      {s.device.includes("iPhone") ? (
                        <Smartphone className="h-4 w-4 text-neutral-500" />
                      ) : (
                        <Laptop className="h-4 w-4 text-neutral-500" />
                      )}
                    </div>
                    <div>
                      <div className="text-xs font-semibold flex items-center gap-2">
                        {s.device}
                        {s.current && (
                          <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                            Thiết bị này
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-neutral-500 flex items-center gap-1.5">
                        <Globe className="h-3 w-3" />
                        {s.location} • {s.ip} • {s.lastActive}
                      </div>
                    </div>
                  </div>
                  {!s.current && (
                    <button
                      type="button"
                      onClick={() => handleRevokeSession(s.id, s.device)}
                      className="rounded-lg border border-red-200 dark:border-red-900/50 px-2.5 py-1 text-[11px] font-semibold text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors"
                    >
                      Thu hồi
                    </button>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* 4. Connected OAuth + Audit Log */}
          <section className="rounded-3xl border border-neutral-200/80 dark:border-neutral-800/80 bg-white/85 dark:bg-neutral-900/80 backdrop-blur-xl p-6 shadow-sm space-y-5">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-500/10 text-rose-600 dark:text-rose-400">
                <Link2 className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold">Liên kết OAuth & Nhật ký bảo mật</h3>
                <p className="text-xs text-neutral-500">Kết nối đa nền tảng & theo dõi hoạt động</p>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {Object.entries(connectedProviders).map(([name, active]) => (
                <button
                  key={name}
                  type="button"
                  onClick={() => toggleProvider(name)}
                  className={`flex items-center justify-between rounded-xl border px-3 py-2 text-xs font-semibold transition-all ${
                    active
                      ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                      : "border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 text-neutral-500"
                  }`}
                >
                  <span>{name}</span>
                  <span className="text-[10px]">{active ? "Đã nối" : "Kết nối"}</span>
                </button>
              ))}
            </div>

            <div className="border-t border-neutral-200 dark:border-neutral-800 pt-4 space-y-2.5">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-neutral-700 dark:text-neutral-300">
                <Activity className="h-3.5 w-3.5 text-rose-500" />
                Nhật ký bảo mật gần đây
              </div>
              <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                {auditLogs.map((log) => (
                  <div
                    key={log.id}
                    className="flex items-start justify-between gap-2 rounded-xl bg-neutral-50 dark:bg-neutral-950/60 px-3 py-2 text-xs"
                  >
                    <div className="flex items-start gap-2">
                      {log.status === "success" ? (
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 mt-0.5 shrink-0" />
                      ) : (
                        <ShieldAlert className="h-3.5 w-3.5 text-amber-500 mt-0.5 shrink-0" />
                      )}
                      <div>
                        <div className="font-semibold">{log.action}</div>
                        <div className="text-[11px] text-neutral-500">{log.detail}</div>
                      </div>
                    </div>
                    <span className="text-[10px] text-neutral-400 shrink-0">{log.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}
