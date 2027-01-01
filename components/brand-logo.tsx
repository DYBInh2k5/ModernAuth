"use client"

import Image from "next/image"
import { cn } from "@/lib/utils"

interface BrandLogoProps {
  size?: "sm" | "md" | "lg"
  showText?: boolean
  subtitle?: string
  className?: string
  textClassName?: string
}

const SIZE_MAP = {
  sm: 32,
  md: 40,
  lg: 48,
}

export function BrandLogo({
  size = "md",
  showText = true,
  subtitle,
  className,
  textClassName,
}: BrandLogoProps) {
  const px = SIZE_MAP[size]

  return (
    <div className={cn("inline-flex items-center gap-3", className)}>
      <div
        className="relative shrink-0 overflow-hidden rounded-xl border border-white/15 bg-neutral-950 shadow-lg shadow-red-500/20"
        style={{ width: px, height: px }}
      >
        <Image
          src="/images/modernauth-logo.jpg"
          alt="ModernAuth Logo"
          width={px}
          height={px}
          className="h-full w-full object-cover"
          priority
        />
      </div>
      {showText && (
        <div className="leading-tight">
          <span className={cn("block font-bold tracking-tight text-neutral-900 dark:text-white", size === "lg" ? "text-xl" : "text-lg", textClassName)}>
            ModernAuth
          </span>
          {subtitle && (
            <span className="block text-[10px] font-semibold uppercase tracking-widest text-neutral-400">
              {subtitle}
            </span>
          )}
        </div>
      )}
    </div>
  )
}
