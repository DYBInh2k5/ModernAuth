"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { ArrowLeft, Ban, CheckCircle2, Lock, Search, Shield, Users } from "lucide-react"
import { toast } from "sonner"
import { ThemeToggle } from "@/components/theme-toggle"
import { BrandLogo } from "@/components/brand-logo"

interface ManagedUser {
  id: string
  name: string
  email: string
  role: "admin" | "moderator" | "user"
  twoFactor: boolean
  status: "active" | "suspended"
  lastLogin: string
}

const INITIAL_USERS: ManagedUser[] = [
  { id: "u-1", name: "Đỗ Yến Bình", email: "binh@modernauth.app", role: "admin", twoFactor: true, status: "active", lastLogin: "Vừa xong" },
  { id: "u-2", name: "Nguyễn Minh Anh", email: "minhanh@acme.com", role: "moderator", twoFactor: true, status: "active", lastLogin: "15 phút trước" },
  { id: "u-3", name: "Trần Quốc Bảo", email: "bao.tran@fpt.com.vn", role: "user", twoFactor: false, status: "active", lastLogin: "2 giờ trước" },
  { id: "u-4", name: "Lê Thảo Vy", email: "vy.le@company.vn", role: "user", twoFactor: true, status: "suspended", lastLogin: "4 ngày trước" },
]

export default function AdminPage() {
  const [users, setUsers] = useState<ManagedUser[]>(INITIAL_USERS)
  const [query, setQuery] = useState("")

  useEffect(() => {
    fetch("/api/admin/users")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data.users) && data.users.length > 0) {
          const mapped: ManagedUser[] = data.users.map((u: any) => ({
            id: u.id,
            name: u.name || u.email.split("@")[0],
            email: u.email,
            role: (["admin", "moderator", "user"].includes(u.role) ? u.role : "user") as ManagedUser["role"],
            twoFactor: Boolean(u.twoFactorEnabled),
            status: "active",
            lastLogin: new Date(u.createdAt).toLocaleDateString("vi-VN"),
          }))
          setUsers(mapped)
        }
      })
      .catch(() => {})
  }, [])

  const filtered = users.filter(
    (u) =>
      u.name.toLowerCase().includes(query.toLowerCase()) ||
      u.email.toLowerCase().includes(query.toLowerCase())
  )

  const handleRoleChange = async (id: string, role: ManagedUser["role"]) => {
    setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, role } : u)))
    if (!id.startsWith("u-")) {
      await fetch("/api/admin/users", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, role }),
      }).catch(() => {})
    }
    toast.success(`Đã cập nhật quyền thành ${role.toUpperCase()}`)
  }

  const handleToggleStatus = (id: string) => {
    setUsers((prev) =>
      prev.map((u) => {
        if (u.id !== id) return u
        const next = u.status === "active" ? "suspended" : "active"
        toast.info(next === "suspended" ? `Đã tạm khóa ${u.email}` : `Đã mở khóa ${u.email}`)
        return { ...u, status: next }
      })
    )
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 relative overflow-hidden">
      <div className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-indigo-500/10 blur-[130px]" />
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-35 dark:opacity-15" />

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
                <Shield className="h-5 w-5 text-indigo-500" />
                Admin & RBAC Console
              </h1>
              <p className="text-xs text-neutral-500 hidden sm:block">
                Quản lý người dùng, phân quyền Role & kiểm soát truy cập
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/security"
              className="rounded-xl border border-neutral-200 dark:border-neutral-800 px-3.5 py-2 text-xs font-semibold hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
            >
              Security Center
            </Link>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-6xl px-6 py-8 space-y-6">
        {/* Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-2xl border border-neutral-200/80 dark:border-neutral-800/80 bg-white/85 dark:bg-neutral-900/80 p-5">
            <div className="text-xs text-neutral-500 mb-1">Tổng người dùng</div>
            <div className="text-2xl font-bold">{users.length}</div>
          </div>
          <div className="rounded-2xl border border-neutral-200/80 dark:border-neutral-800/80 bg-white/85 dark:bg-neutral-900/80 p-5">
            <div className="text-xs text-neutral-500 mb-1">Tài khoản bật 2FA</div>
            <div className="text-2xl font-bold text-emerald-500">
              {Math.round((users.filter((u) => u.twoFactor).length / users.length) * 100)}%
            </div>
          </div>
          <div className="rounded-2xl border border-neutral-200/80 dark:border-neutral-800/80 bg-white/85 dark:bg-neutral-900/80 p-5">
            <div className="text-xs text-neutral-500 mb-1">Rate-Limit Blocked</div>
            <div className="text-2xl font-bold text-amber-500">12</div>
          </div>
          <div className="rounded-2xl border border-neutral-200/80 dark:border-neutral-800/80 bg-white/85 dark:bg-neutral-900/80 p-5">
            <div className="text-xs text-neutral-500 mb-1">Enterprise SSO</div>
            <div className="text-2xl font-bold text-indigo-500">3</div>
          </div>
        </div>

        {/* User Table */}
        <div className="rounded-3xl border border-neutral-200/80 dark:border-neutral-800/80 bg-white/85 dark:bg-neutral-900/80 backdrop-blur-xl p-6 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-indigo-500" />
              <h2 className="text-sm font-bold">Danh sách tài khoản & Phân quyền</h2>
            </div>
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-neutral-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Tìm tên hoặc email..."
                className="w-full rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 pl-8 pr-3 py-2 text-xs focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-neutral-200 dark:border-neutral-800 text-neutral-500">
                  <th className="py-3 font-semibold">Người dùng</th>
                  <th className="py-3 font-semibold">Vai trò (RBAC)</th>
                  <th className="py-3 font-semibold">2FA</th>
                  <th className="py-3 font-semibold">Trạng thái</th>
                  <th className="py-3 font-semibold text-right">Hành động</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200/70 dark:divide-neutral-800/70">
                {filtered.map((u) => (
                  <tr key={u.id} className="hover:bg-neutral-50/70 dark:hover:bg-neutral-800/30">
                    <td className="py-3.5 pr-4">
                      <div className="font-semibold">{u.name}</div>
                      <div className="text-[11px] text-neutral-500">{u.email} • {u.lastLogin}</div>
                    </td>
                    <td className="py-3.5 pr-4">
                      <select
                        value={u.role}
                        onChange={(e) => handleRoleChange(u.id, e.target.value as ManagedUser["role"])}
                        className="rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-950 px-2 py-1 text-xs font-medium"
                      >
                        <option value="admin">Admin</option>
                        <option value="moderator">Moderator</option>
                        <option value="user">User</option>
                      </select>
                    </td>
                    <td className="py-3.5 pr-4">
                      {u.twoFactor ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                          <CheckCircle2 className="h-3 w-3" /> Bật
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full bg-neutral-200/70 dark:bg-neutral-800 px-2 py-0.5 text-[11px] font-medium text-neutral-500">
                          Tắt
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 pr-4">
                      <span
                        className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                          u.status === "active"
                            ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                            : "bg-red-500/10 text-red-600 dark:text-red-400"
                        }`}
                      >
                        {u.status === "active" ? "Hoạt động" : "Tạm khóa"}
                      </span>
                    </td>
                    <td className="py-3.5 text-right">
                      <button
                        type="button"
                        onClick={() => handleToggleStatus(u.id)}
                        className="inline-flex items-center gap-1 rounded-lg border border-neutral-200 dark:border-neutral-800 px-2.5 py-1 text-[11px] font-semibold hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                      >
                        {u.status === "active" ? (
                          <>
                            <Ban className="h-3 w-3 text-red-500" /> Khóa
                          </>
                        ) : (
                          <>
                            <Lock className="h-3 w-3 text-emerald-500" /> Mở khóa
                          </>
                        )}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  )
}
