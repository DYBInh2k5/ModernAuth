import { NextRequest, NextResponse } from "next/server"
import bcrypt from "bcryptjs"
import { z } from "zod"
import { prisma } from "@/lib/prisma"
import { checkRateLimit, getClientIp } from "@/lib/rate-limit"
import { verifyTurnstileToken } from "@/lib/turnstile"

const registerSchema = z.object({
  name: z.string().min(2, "Tên phải có ít nhất 2 ký tự"),
  email: z.string().email("Email không hợp lệ"),
  password: z.string().min(6, "Mật khẩu phải có ít nhất 6 ký tự"),
  turnstileToken: z.string().optional(),
})

export async function POST(request: NextRequest) {
  const ip = getClientIp(request)
  const rl = checkRateLimit(`register:${ip}`, 5, 60_000)
  if (!rl.allowed) {
    return NextResponse.json(
      { message: `Quá nhiều yêu cầu đăng ký. Thử lại sau ${rl.retryAfterSeconds}s` },
      { status: 429 }
    )
  }

  try {
    const body = await request.json()
    const { name, email, password, turnstileToken } = registerSchema.parse(body)

    const turnstileOk = await verifyTurnstileToken(turnstileToken)
    if (!turnstileOk) {
      return NextResponse.json(
        { message: "Xác minh bảo mật Turnstile thất bại, vui lòng thử lại" },
        { status: 400 }
      )
    }

    const existingUser = await prisma.user.findUnique({ where: { email } })
    if (existingUser) {
      return NextResponse.json({ message: "Email đã được sử dụng" }, { status: 400 })
    }

    const hashedPassword = await bcrypt.hash(password, 12)
    const user = await prisma.user.create({
      data: { name, email, password: hashedPassword },
    })

    await prisma.auditLog.create({
      data: {
        userId: user.id,
        action: "Đăng ký tài khoản",
        detail: `Tài khoản mới ${user.email}`,
        ip,
        status: "success",
      },
    })

    return NextResponse.json(
      {
        message: "Đăng ký thành công",
        user: { id: user.id, name: user.name, email: user.email },
      },
      { status: 201 }
    )
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ message: error.errors[0].message }, { status: 400 })
    }

    console.error("Registration error:", error)
    return NextResponse.json(
      { message: "Có lỗi xảy ra trong quá trình đăng ký (kiểm tra kết nối DATABASE_URL)" },
      { status: 500 }
    )
  }
}
