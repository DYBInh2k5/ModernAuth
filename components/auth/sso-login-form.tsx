"use client"

import { useState } from "react"
import { Building2, CheckCircle2, Globe, Loader2, Shield } from "lucide-react"
import { toast } from "sonner"
import { useAuthTheme } from "@/components/auth/auth-theme-context"

const DEMO_WORKSPACES = [
  { domain: "acme.com", provider: "Okta SAML 2.0" },
  { domain: "fpt.com.vn", provider: "Microsoft Entra ID" },
  { domain: "vercel.com", provider: "Google Workspace SSO" },
]

export function SsoLoginForm() {
  const { preset } = useAuthTheme()
  const [domainOrEmail, setDomainOrEmail] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [matchedProvider, setMatchedProvider] = useState<string | null>(null)

  const detectProvider = (value: string) => {
    const clean = value.includes("@") ? value.split("@")[1] : value
    const found = DEMO_WORKSPACES.find((w) => clean.toLowerCase().includes(w.domain))
    return found ? found.provider : "Enterprise SAML 2.0 / OIDC"
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!domainOrEmail.trim()) {
      toast.error("Vui lòng nhập email công ty hoặc tên miền tổ chức")
      return
    }
    setIsLoading(true)
    const provider = detectProvider(domainOrEmail)
    setTimeout(() => {
      setIsLoading(false)
      setMatchedProvider(provider)
      toast.success(`Đã kết nối tới ${provider}`, {
        description: `Đang chuyển hướng xác thực SSO cho ${domainOrEmail}...`,
      })
    }, 650)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-1.5">
        <label className="text-neutral-800 dark:text-neutral-200 text-sm font-medium">
          Email doanh nghiệp hoặc Workspace Domain
        </label>
        <div className="relative">
          <Building2 className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
          <input
            type="text"
            value={domainOrEmail}
            onChange={(e) => {
              setDomainOrEmail(e.target.value)
              setMatchedProvider(null)
            }}
            placeholder="you@acme.com hoặc acme.com"
            className={`form-input pl-10 ${preset.ringClass}`}
            required
          />
        </div>
      </div>

      {/* Quick demo workspace chips */}
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="text-[11px] text-neutral-500 mr-1">Thử nhanh:</span>
        {DEMO_WORKSPACES.map((ws) => (
          <button
            key={ws.domain}
            type="button"
            onClick={() => {
              setDomainOrEmail(ws.domain)
              setMatchedProvider(null)
            }}
            className="inline-flex items-center gap-1 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-800/60 px-2 py-1 text-[11px] font-medium text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
          >
            <Globe className="h-3 w-3 text-neutral-400" />
            {ws.domain}
          </button>
        ))}
      </div>

      {matchedProvider && (
        <div className="flex items-center gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs text-emerald-700 dark:text-emerald-300 animate-in fade-in">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>
            Đã phát hiện Identity Provider: <strong>{matchedProvider}</strong>
          </span>
        </div>
      )}

      <button
        type="submit"
        disabled={isLoading}
        className={`flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r ${preset.buttonGradient} py-3 px-5 text-sm font-semibold text-white shadow-lg transition-all hover:-translate-y-0.5 disabled:opacity-60`}
      >
        {isLoading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Đang định tuyến SSO...
          </>
        ) : (
          <>
            <Shield className="h-4 w-4" />
            Tiếp tục với Enterprise SSO
          </>
        )}
      </button>
    </form>
  )
}
