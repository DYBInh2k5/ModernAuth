import { NextRequest, NextResponse } from "next/server"
import { z } from "zod"
import bcrypt from "bcryptjs"
import { prisma } from "@/lib/prisma"
import { checkRateLimit, getClientIp } from "@/lib/rate-limit"

const resetSchema = z.object({
  token: z.string().min(10, "Token không hợp lệ"),
  password: z.string().min(6, "Mật khẩu phải có ít nhất 6 ký tự"),
})

export async function POST(request: NextRequest) {
  const ip = getClientIp(request)
  const rl = checkRateLimit(`reset-pw:${ip}`, 5, 60_000)
  if (!rl.allowed) {
    return NextResponse.json(
      { message: `Quá nhiều yêu cầu. Vui lòng thử lại sau ${rl.retryAfterSeconds}s` },
      { status: 429 }
    )
  }

  try {
    const body = await request.json()
    const { token, password } = resetSchema.parse(body)

    const record = await prisma.verificationToken.findUnique({
      where: { token },
    })

    if (!record || record.expires < new Date()) {
      return NextResponse.json(
        { message: "Liên kết đặt lại mật khẩu không hợp lệ hoặc đã hết hạn" },
        { status: 400 }
      )
    }

    const hashedPassword = await bcrypt.hash(password, 12)
    const user = await prisma.user.update({
      where: { email: record.identifier },
      data: { password: hashedPassword },
    })

    await prisma.verificationToken.delete({ where: { token } })
    await prisma.auditLog.create({
      data: {
        userId: user.id,
        action: "Đặt lại mật khẩu",
        detail: `Cập nhật mật khẩu thành công cho ${user.email}`,
        ip,
        status: "success",
      },
    })

    return NextResponse.json({ message: "Đặt lại mật khẩu thành công" })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { message: error.errors[0]?.message || "Dữ liệu không hợp lệ" },
        { status: 400 }
      )
    }
    return NextResponse.json(
      { message: "Không thể kết nối cơ sở dữ liệu hoặc token không hợp lệ" },
      { status: 500 }
    )
  }
}
