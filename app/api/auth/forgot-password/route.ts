import { NextRequest, NextResponse } from "next/server"
import { z } from "zod"
import { prisma } from "@/lib/prisma"
import { sendPasswordResetEmail } from "@/lib/email"
import crypto from "crypto"

const forgotPasswordSchema = z.object({
  email: z.string().email("Email không hợp lệ"),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email } = forgotPasswordSchema.parse(body)

    // Kiểm tra user có tồn tại không
    const user = await prisma.user.findUnique({
      where: { email }
    })

    // Luôn trả về success để tránh email enumeration attack
    if (!user) {
      return NextResponse.json(
        { message: "Nếu email tồn tại, bạn sẽ nhận được link đặt lại mật khẩu" },
        { status: 200 }
      )
    }

    // Tạo reset token
    const resetToken = crypto.randomBytes(32).toString('hex')
    const resetTokenExpiry = new Date(Date.now() + 3600000) // 1 hour

    // Lưu token vào database
    await prisma.verificationToken.create({
      data: {
        identifier: email,
        token: resetToken,
        expires: resetTokenExpiry,
      }
    })

    // Gửi email
    const resetUrl = `${process.env.NEXTAUTH_URL}/reset-password?token=${resetToken}&email=${email}`
    await sendPasswordResetEmail(email, resetUrl)

    return NextResponse.json(
      { message: "Nếu email tồn tại, bạn sẽ nhận được link đặt lại mật khẩu" },
      { status: 200 }
    )

  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { message: error.errors[0].message },
        { status: 400 }
      )
    }

    console.error("Forgot password error:", error)
    return NextResponse.json(
      { message: "Có lỗi xảy ra trong quá trình xử lý" },
      { status: 500 }
    )
  }
}