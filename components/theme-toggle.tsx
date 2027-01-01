"use client"

import { useEffect, useState } from "react"
import { useTheme } from "next-themes"
import { Moon, Sun } from "lucide-react"

export function ThemeToggle() {
  const { setTheme, resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const isDark = mounted ? resolvedTheme === "dark" : false

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/80 dark:bg-neutral-900/80 backdrop-blur-md border border-neutral-200 dark:border-neutral-800 text-neutral-700 dark:text-neutral-200 hover:bg-white dark:hover:bg-neutral-800 transition-all duration-200 shadow-sm hover:shadow"
      aria-label="Chuyển đổi giao diện sáng/tối"
    >
      {mounted ? (
        isDark ? (
          <Sun className="h-4 w-4 text-amber-400 transition-transform duration-300 rotate-0" />
        ) : (
          <Moon className="h-4 w-4 text-neutral-700 transition-transform duration-300 rotate-0" />
        )
      ) : (
        <span className="h-4 w-4" />
      )}
    </button>
  )
}
