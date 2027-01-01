import { NextRequest, NextResponse } from "next/server"
import crypto from "crypto"
import { prisma } from "@/lib/prisma"

const memoryQrStore = new Map<string, { status: "pending" | "approved" | "expired"; expires: number }>()

export async function POST() {
  const token = crypto.randomBytes(20).toString("hex")
  const expires = new Date(Date.now() + 60_000)

  try {
    await prisma.qrSession.create({
      data: { token, status: "pending", expires },
    })
  } catch {
    memoryQrStore.set(token, { status: "pending", expires: expires.getTime() })
  }

  return NextResponse.json({
    token,
    qrUrl: `https://modern-auth-seven.vercel.app/login?qr=${token}`,
    expiresIn: 60,
  })
}

export async function GET(request: NextRequest) {
  const token = request.nextUrl.searchParams.get("token")
  if (!token) {
    return NextResponse.json({ message: "Thiếu token" }, { status: 400 })
  }

  try {
    const session = await prisma.qrSession.findUnique({ where: { token } })
    if (!session) {
      return NextResponse.json({ status: "expired" })
    }
    if (session.expires < new Date()) {
      return NextResponse.json({ status: "expired" })
    }
    return NextResponse.json({ status: session.status })
  } catch {
    const mem = memoryQrStore.get(token)
    if (!mem || Date.now() > mem.expires) {
      return NextResponse.json({ status: "expired" })
    }
    return NextResponse.json({ status: mem.status })
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const { token } = await request.json()
    if (!token) {
      return NextResponse.json({ message: "Thiếu token" }, { status: 400 })
    }

    try {
      await prisma.qrSession.update({
        where: { token },
        data: { status: "approved" },
      })
    } catch {
      const mem = memoryQrStore.get(token)
      if (mem) {
        mem.status = "approved"
      } else {
        memoryQrStore.set(token, { status: "approved", expires: Date.now() + 60_000 })
      }
    }

    return NextResponse.json({ status: "approved" })
  } catch {
    return NextResponse.json({ message: "Lỗi cập nhật QR session" }, { status: 400 })
  }
}
