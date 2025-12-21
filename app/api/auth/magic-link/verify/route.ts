import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const token = searchParams.get('token')
    const email = searchParams.get('email')

    if (!token || !email) {
      return NextResponse.redirect(new URL('/login?error=InvalidToken', request.url))
    }

    // Kiểm tra token trong database
    const verificationToken = await prisma.verificationToken.findUnique({
      where: {
        token: token,
      }
    })

    if (!verificationToken || verificationToken.expires < new Date() || verificationToken.identifier !== email) {
      return NextResponse.redirect(new URL('/login?error=ExpiredToken', request.url))
    }

    // Tìm hoặc tạo user
    let user = await prisma.user.findUnique({
      where: { email }
    })

    if (!user) {
      user = await prisma.user.create({
        data: {
          email,
          name: email.split('@')[0],
          emailVerified: new Date(),
        }
      })
    }

    // Xóa token đã sử dụng
    await prisma.verificationToken.delete({
      where: { token }
    })

    // Tạo session (trong thực tế bạn sẽ cần tích hợp với NextAuth session)
    // Hiện tại chỉ redirect đến dashboard
    return NextResponse.redirect(new URL('/dashboard?magicLogin=success', request.url))

  } catch (error) {
    console.error("Magic Link verification error:", error)
    return NextResponse.redirect(new URL('/login?error=VerificationFailed', request.url))
  }
}