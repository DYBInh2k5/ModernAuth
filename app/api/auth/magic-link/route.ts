import { NextRequest, NextResponse } from "next/server"
import { z } from "zod"
import { prisma } from "@/lib/prisma"
import { sendMagicLinkEmail } from "@/lib/email"
import crypto from "crypto"

const magicLinkSchema = z.object({
  email: z.string().email("Email không hợp lệ"),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email } = magicLinkSchema.parse(body)

    // Tạo magic link token
    const token = crypto.randomBytes(32).toString('hex')
    const expires = new Date(Date.now() + 24 * 60 * 60 * 1000) // 24 hours

    // Lưu token vào database
    await prisma.verificationToken.create({
      data: {
        identifier: email,
        token: token,
        expires: expires,
      }
    })

    // Gửi magic link email
    const magicUrl = `${process.env.NEXTAUTH_URL}/api/auth/magic-link/verify?token=${token}&email=${email}`
    await sendMagicLinkEmail(email, magicUrl)

    return NextResponse.json(
      { message: "Magic Link đã được gửi đến email của bạn" },
      { status: 200 }
    )

  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { message: error.errors[0].message },
        { status: 400 }
      )
    }

    console.error("Magic Link error:", error)
    return NextResponse.json(
      { message: "Có lỗi xảy ra khi gửi Magic Link" },
      { status: 500 }
    )
  }
}