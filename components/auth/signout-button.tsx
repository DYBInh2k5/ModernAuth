"use client"

import React from "react"
import { signOut } from "next-auth/react"
import { Button } from "@/components/ui/button"
import { LogOut } from "lucide-react"

export function SignOutButton() {
  return (
    <Button
      variant="outline"
      onClick={() => signOut({ callbackUrl: "/" })}
      className="flex items-center space-x-2"
    >
      <LogOut className="h-4 w-4" />
      <span>Đăng xuất</span>
    </Button>
  )
}