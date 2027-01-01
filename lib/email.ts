import { Resend } from "resend"

function getResendClient() {
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    throw new Error("RESEND_API_KEY is not configured")
  }
  return new Resend(apiKey)
}

const DEFAULT_FROM = process.env.FROM_EMAIL || "ModernAuth <onboarding@resend.dev>"

export async function sendMagicLinkEmail(email: string, url: string) {
  try {
    const resend = getResendClient()
    await resend.emails.send({
      from: DEFAULT_FROM,
      to: email,
      subject: "Đăng nhập không cần mật khẩu - ModernAuth",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #4F46E5;">Đăng nhập ModernAuth</h2>
          <p>Bạn đã yêu cầu đăng nhập bằng Magic Link. Nhấp vào nút bên dưới để đăng nhập:</p>
          <a href="${url}" style="display: inline-block; background: #4F46E5; color: white; padding: 12px 24px; text-decoration: none; border-radius: 8px; margin: 20px 0;">
            Đăng nhập ngay
          </a>
          <p style="color: #666; font-size: 14px;">
            Link này sẽ hết hạn sau 24 giờ. Nếu bạn không yêu cầu đăng nhập, hãy bỏ qua email này.
          </p>
        </div>
      `,
    })
    return { success: true }
  } catch (error) {
    console.error("Email send error:", error)
    return { success: false, error }
  }
}

export async function sendPasswordResetEmail(email: string, url: string) {
  try {
    const resend = getResendClient()
    await resend.emails.send({
      from: DEFAULT_FROM,
      to: email,
      subject: "Đặt lại mật khẩu - ModernAuth",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #DC2626;">Đặt lại mật khẩu</h2>
          <p>Bạn đã yêu cầu đặt lại mật khẩu. Nhấp vào nút bên dưới để tạo mật khẩu mới:</p>
          <a href="${url}" style="display: inline-block; background: #DC2626; color: white; padding: 12px 24px; text-decoration: none; border-radius: 8px; margin: 20px 0;">
            Đặt lại mật khẩu
          </a>
          <p style="color: #666; font-size: 14px;">
            Link này sẽ hết hạn sau 1 giờ. Nếu bạn không yêu cầu đặt lại mật khẩu, hãy bỏ qua email này.
          </p>
        </div>
      `,
    })
    return { success: true }
  } catch (error) {
    console.error("Email send error:", error)
    return { success: false, error }
  }
}

export async function sendOtpEmail(email: string, code: string) {
  try {
    const resend = getResendClient()
    await resend.emails.send({
      from: DEFAULT_FROM,
      to: email,
      subject: `Mã xác thực OTP của bạn là ${code} - ModernAuth`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 520px; margin: 0 auto; padding: 24px; border: 1px solid #e5e7eb; border-radius: 16px;">
          <h2 style="color: #dc2626; margin-top: 0;">Mã xác thực ModernAuth</h2>
          <p style="color: #374151; font-size: 14px;">Sử dụng mã OTP 6 chữ số bên dưới để hoàn tất đăng nhập:</p>
          <div style="background: #f9fafb; border: 1px dashed #d1d5db; border-radius: 12px; padding: 16px; text-align: center; margin: 20px 0;">
            <span style="font-size: 32px; font-weight: 800; letter-spacing: 8px; color: #111827;">${code}</span>
          </div>
          <p style="color: #6b7280; font-size: 12px;">Mã này sẽ hết hạn sau 5 phút. Không chia sẻ mã này cho bất kỳ ai.</p>
        </div>
      `,
    })
    return { success: true }
  } catch (error) {
    console.error("OTP email send error:", error)
    return { success: false, error }
  }
}
