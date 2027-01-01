import { NextRequest, NextResponse } from "next/server"
import crypto from "crypto"
import { z } from "zod"
import { prisma } from "@/lib/prisma"
import { checkRateLimit, getClientIp } from "@/lib/rate-limit"
import { sendOtpEmail } from "@/lib/email"

const sendOtpSchema = z.object({
  identifier: z.string().min(4),
  type: z.enum(["email", "sms"]),
})

export async function POST(request: NextRequest) {
  const ip = getClientIp(request)
  const rl = checkRateLimit(`otp-send:${ip}`, 6, 60_000)
  if (!rl.allowed) {
    return NextResponse.json(
      { message: `Bạn thao tác quá nhanh. Thử lại sau ${rl.retryAfterSeconds}s` },
      { status: 429 }
    )
  }

  try {
    const body = await request.json()
    const { identifier, type } = sendOtpSchema.parse(body)

    const code = crypto.randomInt(100000, 999999).toString()
    const codeHash = crypto.createHash("sha256").update(code).digest("hex")
    const expires = new Date(Date.now() + 5 * 60 * 1000)

    try {
      await prisma.otpCode.deleteMany({ where: { identifier, type } })
      await prisma.otpCode.create({
        data: { identifier, codeHash, type, expires },
      })
    } catch {
      // Fallback khi chưa cấu hình DATABASE_URL
      return NextResponse.json({
        message: "OTP đã sẵn sàng (chế độ preview chưa kết nối DB)",
        previewCode: type === "email" ? "123456" : "654321",
        mode: "preview",
      })
    }

    if (type === "email" && process.env.RESEND_API_KEY) {
      const emailResult = await sendOtpEmail(identifier, code)
      if (!emailResult.success) {
        return NextResponse.json(
          { message: "Không thể gửi email OTP qua Resend, vui lòng kiểm tra RESEND_API_KEY hoặc FROM_EMAIL" },
          { status: 500 }
        )
      }
    }

    return NextResponse.json({
      message: `Đã gửi mã OTP tới ${identifier}`,
      previewCode: process.env.RESEND_API_KEY ? undefined : code,
      mode: "database",
    })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ message: "Thông tin không hợp lệ" }, { status: 400 })
    }
    return NextResponse.json({ message: "Lỗi hệ thống" }, { status: 500 })
  }
}
