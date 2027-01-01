import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { z } from "zod"

export const dynamic = "force-dynamic"

export async function GET() {
  try {
    const users = await prisma.user.findMany({
      orderBy: { createdAt: "desc" },
      take: 50,
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        twoFactorEnabled: true,
        createdAt: true,
      },
    })
    return NextResponse.json({ users })
  } catch {
    return NextResponse.json({ users: [] })
  }
}

const patchSchema = z.object({
  id: z.string().min(1),
  role: z.enum(["admin", "moderator", "user"]),
})

export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json()
    const { id, role } = patchSchema.parse(body)
    const updated = await prisma.user.update({
      where: { id },
      data: { role },
      select: { id: true, role: true },
    })
    return NextResponse.json({ user: updated })
  } catch {
    return NextResponse.json({ message: "Không thể cập nhật quyền" }, { status: 400 })
  }
}
