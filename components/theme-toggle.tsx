"use client"

import { useTheme } from "next-themes"

export function ThemeToggle() {
  const { setTheme, theme } = useTheme()

  return (
    <button
      onClick={() => setTheme(theme === "light" ? "dark" : "light")}
      className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/80 dark:bg-neutral-800/80 backdrop-blur-sm border border-neutral-200 dark:border-neutral-700 text-neutral-700 dark:text-neutral-200 hover:bg-white dark:hover:bg-neutral-800 transition-all duration-300 shadow-lg"
    >
      <span className="material-symbols-outlined text-xl transition-transform duration-300 hover:rotate-180">
        {theme === "light" ? "dark_mode" : "light_mode"}
      </span>
      <span className="sr-only">Toggle theme</span>
    </button>
  )
}