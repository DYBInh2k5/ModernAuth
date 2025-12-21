import { NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { credential } = body

    // Trong production, bạn sẽ cần:
    // 1. Verify attestation object
    // 2. Validate client data JSON
    // 3. Check challenge
    // 4. Store credential cho user
    // 5. Tạo session

    console.log("Received passkey credential:", credential.id)

    // Mock verification - trong thực tế cần implement đầy đủ
    const isValid = credential && credential.id

    if (isValid) {
      return NextResponse.json({
        success: true,
        message: "Passkey xác thực thành công",
      })
    } else {
      return NextResponse.json(
        { message: "Passkey xác thực thất bại" },
        { status: 400 }
      )
    }
  } catch (error) {
    console.error("Passkey verification error:", error)
    return NextResponse.json(
      { message: "Lỗi xác thực Passkey" },
      { status: 500 }
    )
  }
}