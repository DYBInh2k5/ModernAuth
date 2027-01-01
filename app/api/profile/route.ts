import { NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { z } from "zod"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export const dynamic = "force-dynamic"

export async function GET() {
  const session = await getServerSession(authOptions)
  if (!session?.user?.email) {
    return NextResponse.json({ message: "Chưa đăng nhập" }, { status: 401 })
  }

  try {
    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
      select: {
        id: true,
        name: true,
        email: true,
        image: true,
        phone: true,
        role: true,
        twoFactorEnabled: true,
        createdAt: true,
      },
    })
    return NextResponse.json({ user })
  } catch {
    return NextResponse.json({ message: "Lỗi tải hồ sơ" }, { status: 500 })
  }
}

const updateProfileSchema = z.object({
  name: z.string().min(2, "Tên phải có ít nhất 2 ký tự").max(80),
  phone: z.string().max(25).optional().nullable(),
})

export async function PATCH(request: NextRequest) {
  const session = await getServerSession(authOptions)
  if (!session?.user?.email) {
    return NextResponse.json({ message: "Chưa đăng nhập" }, { status: 401 })
  }

  try {
    const body = await request.json()
    const { name, phone } = updateProfileSchema.parse(body)

    const user = await prisma.user.update({
      where: { email: session.user.email },
      data: { name, phone: phone || null },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        role: true,
      },
    })

    await prisma.auditLog.create({
      data: {
        userId: user.id,
        action: "Cập nhật hồ sơ",
        detail: `Đổi tên hiển thị thành ${name}`,
        status: "success",
      },
    })

    return NextResponse.json({ user, message: "Đã lưu hồ sơ cá nhân" })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ message: error.errors[0]?.message || "Dữ liệu không hợp lệ" }, { status: 400 })
    }
    return NextResponse.json({ message: "Không thể cập nhật hồ sơ" }, { status: 500 })
  }
}
