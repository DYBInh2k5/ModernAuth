import { NextResponse } from "next/server"
import { generateSecret, generateURI } from "otplib"
import crypto from "crypto"

export async function POST() {
  const secret = generateSecret()
  const otpauthUrl = generateURI({
    issuer: "ModernAuth",
    label: "user@modernauth.app",
    secret,
  })
  const backupCodes = Array.from({ length: 6 }, () => {
    const part1 = crypto.randomBytes(2).toString("hex").toUpperCase()
    const part2 = crypto.randomBytes(1).toString("hex").toUpperCase()
    return `MA-${part1}-${part2}`
  })

  return NextResponse.json({
    secret,
    otpauthUrl,
    backupCodes,
  })
}
