"use client"

import { useEffect, useState } from "react"
import { getProviders, signIn } from "next-auth/react"
import { Loader2 } from "lucide-react"
import { toast } from "sonner"

const PROVIDER_ENV_HINTS: Record<string, string> = {
  google: "GOOGLE_CLIENT_ID & GOOGLE_CLIENT_SECRET",
  github: "GITHUB_CLIENT_ID & GITHUB_CLIENT_SECRET",
  discord: "DISCORD_CLIENT_ID & DISCORD_CLIENT_SECRET",
  apple: "APPLE_ID & APPLE_SECRET",
}

export function OAuthButtons() {
  const [isLoading, setIsLoading] = useState<string | null>(null)
  const [availableProviders, setAvailableProviders] = useState<Record<string, boolean> | null>(null)

  useEffect(() => {
    getProviders()
      .then((res) => {
        if (!res) return
        const map: Record<string, boolean> = {}
        Object.keys(res).forEach((k) => {
          map[k] = true
        })
        setAvailableProviders(map)
      })
      .catch(() => {})
  }, [])

  const handleOAuthSignIn = async (providerId: string, label: string) => {
    if (availableProviders && !availableProviders[providerId]) {
      toast.info(`${label} chưa được cấu hình biến môi trường`, {
        description: `Thêm ${PROVIDER_ENV_HINTS[providerId]} vào Vercel / .env để kích hoạt.`,
      })
      return
    }
    setIsLoading(providerId)
    try {
      await signIn(providerId, { callbackUrl: "/dashboard" })
    } catch {
      toast.error(`Không thể kết nối tới ${label}`)
    } finally {
      setIsLoading(null)
    }
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
      {/* Google */}
      <button
        type="button"
        className="btn-social group"
        onClick={() => handleOAuthSignIn("google", "Google")}
        disabled={isLoading === "google"}
        title="Đăng nhập với Google"
      >
        {isLoading === "google" ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <svg className="h-4 w-4 transition-transform group-hover:scale-110" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z" />
            <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z" />
            <path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z" />
            <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z" />
          </svg>
        )}
        <span className="text-xs font-medium">Google</span>
      </button>

      {/* GitHub */}
      <button
        type="button"
        className="btn-social group"
        onClick={() => handleOAuthSignIn("github", "GitHub")}
        disabled={isLoading === "github"}
        title="Đăng nhập với GitHub"
      >
        {isLoading === "github" ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <svg className="h-4 w-4 fill-current transition-transform group-hover:scale-110" viewBox="0 0 24 24">
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12" />
          </svg>
        )}
        <span className="text-xs font-medium">GitHub</span>
      </button>

      {/* Discord */}
      <button
        type="button"
        className="btn-social group"
        onClick={() => handleOAuthSignIn("discord", "Discord")}
        disabled={isLoading === "discord"}
        title="Đăng nhập với Discord"
      >
        {isLoading === "discord" ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <svg className="h-4 w-4 text-[#5865F2] fill-current transition-transform group-hover:scale-110" viewBox="0 0 24 24">
            <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028Z" />
          </svg>
        )}
        <span className="text-xs font-medium">Discord</span>
      </button>

      {/* Apple */}
      <button
        type="button"
        className="btn-social group"
        onClick={() => handleOAuthSignIn("apple", "Apple")}
        disabled={isLoading === "apple"}
        title="Đăng nhập với Apple"
      >
        {isLoading === "apple" ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <svg className="h-4 w-4 fill-current transition-transform group-hover:scale-110" viewBox="0 0 24 24">
            <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01ZM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25Z" />
          </svg>
        )}
        <span className="text-xs font-medium">Apple</span>
      </button>
    </div>
  )
}
