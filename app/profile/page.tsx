"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, Loader2, Mail, Phone, Save, ShieldCheck, User } from "lucide-react"
import { toast } from "sonner"
import { BrandLogo } from "@/components/brand-logo"
import { ThemeToggle } from "@/components/theme-toggle"

interface ProfileData {
  name: string | null
  email: string
  image: string | null
  phone: string | null
  role: string
  twoFactorEnabled: boolean
}

export default function ProfilePage() {
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [unauthenticated, setUnauthenticated] = useState(false)
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [profile, setProfile] = useState<ProfileData | null>(null)

  useEffect(() => {
    fetch("/api/profile")
      .then(async (res) => {
        if (res.status === 401) {
          setUnauthenticated(true)
          return null
        }
        return res.json()
      })
      .then((data) => {
        if (data?.user) {
          setProfile(data.user)
          setName(data.user.name || "")
          setPhone(data.user.phone || "")
        }
      })
      .finally(() => setLoading(false))
  }, [])

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    try {
      const res = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone }),
      })
      const data = await res.json()
      if (res.ok) {
        toast.success(data.message || "Đã cập nhật hồ sơ!")
        if (data.user) setProfile((p) => (p ? { ...p, ...data.user } : p))
      } else {
        toast.error(data.message || "Không thể lưu hồ sơ")
      }
    } catch {
      toast.error("Lỗi kết nối máy chủ")
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 relative overflow-hidden">
      <div className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-red-500/10 blur-[130px]" />
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-35 dark:opacity-15" />

      <header className="relative z-10 border-b border-neutral-200/80 dark:border-neutral-800/80 bg-white/75 dark:bg-neutral-900/75 backdrop-blur-xl">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-1.5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 px-3 py-2 text-xs font-semibold hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Dashboard
            </Link>
            <BrandLogo size="sm" showText={false} />
            <h1 className="text-base font-bold">Hồ sơ cá nhân</h1>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-2xl px-6 py-10">
        <div className="rounded-3xl border border-neutral-200/80 dark:border-neutral-800/80 bg-white/85 dark:bg-neutral-900/80 backdrop-blur-xl p-6 sm:p-8 shadow-sm">
          {loading ? (
            <div className="flex items-center justify-center py-12 text-sm text-neutral-500 gap-2">
              <Loader2 className="h-4 w-4 animate-spin" />
              Đang tải thông tin...
            </div>
          ) : unauthenticated ? (
            <div className="text-center py-8 space-y-4">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-red-500/10 text-red-500">
                <User className="h-6 w-6" />
              </div>
              <h2 className="text-lg font-bold">Bạn chưa đăng nhập</h2>
              <p className="text-xs text-neutral-500">
                Vui lòng đăng nhập để xem và chỉnh sửa hồ sơ cá nhân lưu trên Neon PostgreSQL.
              </p>
              <Link
                href="/login"
                className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-red-600 to-rose-600 px-5 py-2.5 text-xs font-semibold text-white shadow-md"
              >
                Đăng nhập ngay
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSave} className="space-y-5">
              <div className="flex items-center gap-4 pb-4 border-b border-neutral-200 dark:border-neutral-800">
                {profile?.image ? (
                  <Image
                    src={profile.image}
                    alt={profile.name || "Avatar"}
                    width={64}
                    height={64}
                    unoptimized
                    className="h-16 w-16 rounded-2xl border border-neutral-200 dark:border-neutral-700 object-cover"
                  />
                ) : (
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-red-500/10 text-red-600 dark:text-red-400">
                    <User className="h-8 w-8" />
                  </div>
                )}
                <div>
                  <div className="text-lg font-bold">{profile?.name || "Người dùng"}</div>
                  <div className="text-xs text-neutral-500 flex items-center gap-1.5">
                    <Mail className="h-3.5 w-3.5" />
                    {profile?.email}
                  </div>
                  <div className="mt-1.5 flex items-center gap-2">
                    <span className="rounded-full bg-neutral-100 dark:bg-neutral-800 px-2.5 py-0.5 text-[10px] font-semibold uppercase">
                      {profile?.role || "user"}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                      <ShieldCheck className="h-3 w-3" />
                      {profile?.twoFactorEnabled ? "2FA Đã bật" : "Neon Synced"}
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium">Họ và tên</label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="form-input pl-10"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium">Số điện thoại</label>
                <div className="relative">
                  <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+84 912 345 678"
                    className="form-input pl-10"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={saving}
                className="btn-primary"
              >
                {saving ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Đang lưu...
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4" />
                    Lưu thay đổi
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </main>
    </div>
  )
}
