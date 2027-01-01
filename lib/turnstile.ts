export async function verifyTurnstileToken(token?: string | null): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY
  // Nếu chưa cấu hình TURNSTILE_SECRET_KEY thì bỏ qua kiểm tra để không chặn dev/demo
  if (!secret) return true
  if (!token) return false

  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        secret,
        response: token,
      }),
    })
    const data = await res.json()
    return Boolean(data?.success)
  } catch {
    return false
  }
}
