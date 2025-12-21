import { NextResponse } from "next/server"
import crypto from "crypto"

export async function POST() {
  try {
    // Tạo random challenge
    const challenge = crypto.randomBytes(32)
    
    return NextResponse.json({
      challenge: Array.from(challenge),
      allowCredentials: [], // Có thể thêm credentials đã đăng ký
    })
  } catch (error) {
    console.error("Challenge generation error:", error)
    return NextResponse.json(
      { message: "Không thể tạo challenge" },
      { status: 500 }
    )
  }
}