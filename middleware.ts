import { withAuth } from "next-auth/middleware"
import { NextResponse } from "next/server"

export default withAuth(
  function middleware(req) {
    const { nextUrl } = req
    const isLoggedIn = !!req.nextauth.token

    const isAuthPage = nextUrl.pathname.startsWith("/login") || 
                       nextUrl.pathname.startsWith("/register") ||
                       nextUrl.pathname.startsWith("/forgot-password") ||
                       nextUrl.pathname.startsWith("/reset-password")

    const isProtectedPage = nextUrl.pathname.startsWith("/dashboard")

    // Redirect logged in users away from auth pages
    if (isLoggedIn && isAuthPage) {
      return NextResponse.redirect(new URL("/dashboard", nextUrl))
    }

    // Redirect non-logged in users away from protected pages
    if (!isLoggedIn && isProtectedPage) {
      return NextResponse.redirect(new URL("/login", nextUrl))
    }

    return NextResponse.next()
  },
  {
    callbacks: {
      authorized: () => true, // Allow all requests to pass through middleware
    },
  }
)

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
}