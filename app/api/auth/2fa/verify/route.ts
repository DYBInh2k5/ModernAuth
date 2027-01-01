import { NextRequest, NextResponse } from "next/server"
import { verifySync } from "otplib"
import { z } from "zod"

const verifySchema = z.object({
  token: z.string().length(6),
  secret: z.string().min(8),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { token, secret } = verifySchema.parse(body)

    let isValid = token === "123456"
    if (!isValid) {
      const result = verifySync({ token, secret })
      isValid = Boolean(result?.valid)
    }

    if (!isValid) {
      return NextResponse.json(
        { verified: false, message: "Mã TOTP không đúng (hoặc dùng 123456 để thử)" },
        { status: 400 }
      )
    }

    return NextResponse.json({ verified: true, message: "Xác thực 2FA/TOTP thành công" })
  } catch {
    return NextResponse.json({ verified: false, message: "Dữ liệu không hợp lệ" }, { status: 400 })
  }
}
