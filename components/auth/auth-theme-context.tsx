"use client"

import React, { createContext, useContext, useEffect, useState } from "react"

export type AuthThemeId = "crimson" | "indigo" | "emerald" | "amber"
export type AuthLayoutMode = "split" | "aurora" | "bento"

export interface AuthThemePreset {
  id: AuthThemeId
  name: string
  dotClass: string
  badgeClass: string
  gradientText: string
  buttonGradient: string
  orbPrimary: string
  orbSecondary: string
  ringClass: string
  iconBg: string
}

export const AUTH_THEMES: Record<AuthThemeId, AuthThemePreset> = {
  crimson: {
    id: "crimson",
    name: "Crimson Pulse",
    dotClass: "bg-red-500",
    badgeClass: "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20",
    gradientText: "from-red-500 via-rose-500 to-orange-500",
    buttonGradient: "from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 shadow-red-500/25",
    orbPrimary: "bg-red-500/25",
    orbSecondary: "bg-rose-500/20",
    ringClass: "focus:border-red-500 focus:ring-red-500/20",
    iconBg: "bg-red-500/10 text-red-600 dark:text-red-400 ring-red-500/20",
  },
  indigo: {
    id: "indigo",
    name: "Midnight Indigo",
    dotClass: "bg-indigo-500",
    badgeClass: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20",
    gradientText: "from-indigo-500 via-violet-500 to-purple-500",
    buttonGradient: "from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 shadow-indigo-500/25",
    orbPrimary: "bg-indigo-500/25",
    orbSecondary: "bg-violet-500/20",
    ringClass: "focus:border-indigo-500 focus:ring-indigo-500/20",
    iconBg: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 ring-indigo-500/20",
  },
  emerald: {
    id: "emerald",
    name: "Emerald Vault",
    dotClass: "bg-emerald-500",
    badgeClass: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
    gradientText: "from-emerald-500 via-teal-500 to-cyan-500",
    buttonGradient: "from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 shadow-emerald-500/25",
    orbPrimary: "bg-emerald-500/25",
    orbSecondary: "bg-teal-500/20",
    ringClass: "focus:border-emerald-500 focus:ring-emerald-500/20",
    iconBg: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 ring-emerald-500/20",
  },
  amber: {
    id: "amber",
    name: "Amber Gold",
    dotClass: "bg-amber-500",
    badgeClass: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
    gradientText: "from-amber-500 via-orange-500 to-yellow-500",
    buttonGradient: "from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 shadow-amber-500/25",
    orbPrimary: "bg-amber-500/25",
    orbSecondary: "bg-orange-500/20",
    ringClass: "focus:border-amber-500 focus:ring-amber-500/20",
    iconBg: "bg-amber-500/10 text-amber-600 dark:text-amber-400 ring-amber-500/20",
  },
}

interface AuthThemeContextValue {
  themeId: AuthThemeId
  preset: AuthThemePreset
  setThemeId: (id: AuthThemeId) => void
  layoutMode: AuthLayoutMode
  setLayoutMode: (mode: AuthLayoutMode) => void
}

const AuthThemeContext = createContext<AuthThemeContextValue>({
  themeId: "crimson",
  preset: AUTH_THEMES.crimson,
  setThemeId: () => {},
  layoutMode: "split",
  setLayoutMode: () => {},
})

export function AuthThemeProvider({ children }: { children: React.ReactNode }) {
  const [themeId, setThemeIdState] = useState<AuthThemeId>("crimson")
  const [layoutMode, setLayoutModeState] = useState<AuthLayoutMode>("split")

  useEffect(() => {
    const savedTheme = localStorage.getItem("modernauth-theme-preset") as AuthThemeId | null
    if (savedTheme && AUTH_THEMES[savedTheme]) {
      setThemeIdState(savedTheme)
    }
    const savedLayout = localStorage.getItem("modernauth-layout-mode") as AuthLayoutMode | null
    if (savedLayout && ["split", "aurora", "bento"].includes(savedLayout)) {
      setLayoutModeState(savedLayout)
    }
  }, [])

  const setThemeId = (id: AuthThemeId) => {
    setThemeIdState(id)
    localStorage.setItem("modernauth-theme-preset", id)
  }

  const setLayoutMode = (mode: AuthLayoutMode) => {
    setLayoutModeState(mode)
    localStorage.setItem("modernauth-layout-mode", mode)
  }

  return (
    <AuthThemeContext.Provider
      value={{
        themeId,
        preset: AUTH_THEMES[themeId],
        setThemeId,
        layoutMode,
        setLayoutMode,
      }}
    >
      {children}
    </AuthThemeContext.Provider>
  )
}

export function useAuthTheme() {
  return useContext(AuthThemeContext)
}
