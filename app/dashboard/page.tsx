import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { LogOut, User, Mail, Calendar } from "lucide-react"
import { SignOutButton } from "@/components/auth/signout-button"

export default async function DashboardPage() {
  const session = await getServerSession(authOptions)

  if (!session?.user) {
    redirect("/login")
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Dashboard</h1>
            <p className="text-muted-foreground">
              Chào mừng trở lại, {session.user.name}!
            </p>
          </div>
          <SignOutButton />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Thông tin tài khoản
              </CardTitle>
              <User className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">{session.user.email}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <User className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">Role: {(session.user as any).role || 'user'}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Trạng thái đăng nhập
              </CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">Hoạt động</div>
              <p className="text-xs text-muted-foreground">
                Phiên đăng nhập hợp lệ
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Bảo mật
              </CardTitle>
              <div className="h-4 w-4 text-green-600">🔐</div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">Cao</div>
              <p className="text-xs text-muted-foreground">
                NextAuth v4 + JWT
              </p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Tính năng hiện đại</CardTitle>
            <CardDescription>
              Các tính năng đăng nhập hiện đại đã được tích hợp
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center space-x-3 p-3 rounded-lg bg-green-50 dark:bg-green-900/20">
                <div className="text-green-600">✅</div>
                <div>
                  <div className="font-medium">OAuth 2.0</div>
                  <div className="text-sm text-muted-foreground">Google, GitHub</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-3 p-3 rounded-lg bg-green-50 dark:bg-green-900/20">
                <div className="text-green-600">✅</div>
                <div>
                  <div className="font-medium">Credentials</div>
                  <div className="text-sm text-muted-foreground">Email + Password</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-3 p-3 rounded-lg bg-green-50 dark:bg-green-900/20">
                <div className="text-green-600">✅</div>
                <div>
                  <div className="font-medium">Magic Link</div>
                  <div className="text-sm text-muted-foreground">Đăng nhập không mật khẩu</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-3 p-3 rounded-lg bg-green-50 dark:bg-green-900/20">
                <div className="text-green-600">✅</div>
                <div>
                  <div className="font-medium">Passkey/WebAuthn</div>
                  <div className="text-sm text-muted-foreground">Sinh trắc học</div>
                </div>
              </div>

              <div className="flex items-center space-x-3 p-3 rounded-lg bg-green-50 dark:bg-green-900/20">
                <div className="text-green-600">✅</div>
                <div>
                  <div className="font-medium">Forgot Password</div>
                  <div className="text-sm text-muted-foreground">Đặt lại mật khẩu qua email</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-3 p-3 rounded-lg bg-yellow-50 dark:bg-yellow-900/20">
                <div className="text-yellow-600">🚧</div>
                <div>
                  <div className="font-medium">2FA/TOTP</div>
                  <div className="text-sm text-muted-foreground">Sắp ra mắt</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}