import { Resend } from 'resend'

function getResendClient() {
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    throw new Error('RESEND_API_KEY is not configured')
  }
  return new Resend(apiKey)
}

export async function sendMagicLinkEmail(email: string, url: string) {
  try {
    const resend = getResendClient()
    await resend.emails.send({
      from: process.env.FROM_EMAIL || 'noreply@localhost.com',
      to: email,
      subject: 'Đăng nhập không cần mật khẩu - ModernAuth',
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
      `
    })
    return { success: true }
  } catch (error) {
    console.error('Email send error:', error)
    return { success: false, error }
  }
}

export async function sendPasswordResetEmail(email: string, url: string) {
  try {
    const resend = getResendClient()
    await resend.emails.send({
      from: process.env.FROM_EMAIL || 'noreply@localhost.com',
      to: email,
      subject: 'Đặt lại mật khẩu - ModernAuth',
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
      `
    })
    return { success: true }
  } catch (error) {
    console.error('Email send error:', error)
    return { success: false, error }
  }
}