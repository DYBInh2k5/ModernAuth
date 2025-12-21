import React from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute -top-20 -right-20 h-80 w-80 rounded-full bg-red-500/10 blur-[100px] animate-pulse"></div>
      <div className="absolute top-40 -left-20 h-60 w-60 rounded-full bg-red-500/5 blur-[80px] animate-pulse" style={{animationDelay: '-2s'}}></div>
      <div className="absolute bottom-20 right-40 h-40 w-40 rounded-full bg-red-500/8 blur-[60px] animate-pulse" style={{animationDelay: '-4s'}}></div>
      
      <div className="absolute top-4 right-4">
        <ThemeToggle />
      </div>
      
      <div className="flex items-center justify-center min-h-screen p-4">
        <div className="text-center space-y-8 max-w-2xl">
          <div className="space-y-4">
            <h1 className="text-6xl font-bold text-neutral-900 dark:text-white mb-4 animate-fade-in">
              ModernAuth
            </h1>
            <p className="text-xl text-neutral-600 dark:text-neutral-300 animate-fade-in">
              Hệ thống đăng nhập hiện đại với NextAuth v4
            </p>
            <p className="text-neutral-500 dark:text-neutral-400 max-w-lg mx-auto animate-fade-in">
              Tích hợp OAuth, Magic Link, Passkey và nhiều tính năng bảo mật tiên tiến khác
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up">
            <Button asChild size="lg" className="bg-primary text-white hover:bg-red-600">
              <Link href="/login">
                Đăng nhập
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-neutral-300 dark:border-neutral-600 text-neutral-900 dark:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800">
              <Link href="/register">
                Đăng ký
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 animate-fade-in">
            <div className="bg-white/80 dark:bg-neutral-800/80 backdrop-blur-sm rounded-lg p-6 text-center border border-neutral-200 dark:border-neutral-700 shadow-lg">
              <div className="text-3xl mb-3">🔐</div>
              <h3 className="text-neutral-900 dark:text-white font-semibold mb-2">Bảo mật cao</h3>
              <p className="text-neutral-600 dark:text-neutral-300 text-sm">
                NextAuth v4, JWT, OAuth 2.0, bcrypt và WebAuthn
              </p>
            </div>
            
            <div className="bg-white/80 dark:bg-neutral-800/80 backdrop-blur-sm rounded-lg p-6 text-center border border-neutral-200 dark:border-neutral-700 shadow-lg">
              <div className="text-3xl mb-3">⚡</div>
              <h3 className="text-neutral-900 dark:text-white font-semibold mb-2">Siêu hiện đại</h3>
              <p className="text-neutral-600 dark:text-neutral-300 text-sm">
                Passkey, Magic Link, OAuth và tất cả tính năng 2025
              </p>
            </div>
            
            <div className="bg-white/80 dark:bg-neutral-800/80 backdrop-blur-sm rounded-lg p-6 text-center border border-neutral-200 dark:border-neutral-700 shadow-lg">
              <div className="text-3xl mb-3">🎨</div>
              <h3 className="text-neutral-900 dark:text-white font-semibold mb-2">UI/UX đẹp</h3>
              <p className="text-neutral-600 dark:text-neutral-300 text-sm">
                Glass morphism, animations, dark mode và responsive
              </p>
            </div>
          </div>

          {/* Feature showcase */}
          <div className="mt-12 space-y-4">
            <h3 className="text-neutral-900 dark:text-white text-xl font-semibold text-center mb-6">
              Tính năng đăng nhập hiện đại
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <div className="bg-white/60 dark:bg-neutral-800/60 backdrop-blur-sm rounded-lg p-4 text-center border border-neutral-200 dark:border-neutral-700">
                <div className="text-2xl mb-2">🔑</div>
                <div className="text-neutral-900 dark:text-white text-sm font-medium">Email + Password</div>
              </div>
              <div className="bg-white/60 dark:bg-neutral-800/60 backdrop-blur-sm rounded-lg p-4 text-center border border-neutral-200 dark:border-neutral-700">
                <div className="text-2xl mb-2">🌐</div>
                <div className="text-neutral-900 dark:text-white text-sm font-medium">OAuth 2.0</div>
              </div>
              <div className="bg-white/60 dark:bg-neutral-800/60 backdrop-blur-sm rounded-lg p-4 text-center border border-neutral-200 dark:border-neutral-700">
                <div className="text-2xl mb-2">✨</div>
                <div className="text-neutral-900 dark:text-white text-sm font-medium">Magic Link</div>
              </div>
              <div className="bg-white/60 dark:bg-neutral-800/60 backdrop-blur-sm rounded-lg p-4 text-center border border-neutral-200 dark:border-neutral-700">
                <div className="text-2xl mb-2">👆</div>
                <div className="text-neutral-900 dark:text-white text-sm font-medium">Passkey</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}