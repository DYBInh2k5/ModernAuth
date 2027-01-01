import React from 'react'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/theme-provider'
import { Toaster } from 'sonner'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'ModernAuth — Enterprise Authentication',
  description: 'Hệ thống xác thực đa phương thức hiện đại với NextAuth, Passkey, OTP, QR Code & Magic Link',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster
            position="top-right"
            richColors
            closeButton
            toastOptions={{
              className: 'rounded-2xl border border-neutral-200 dark:border-neutral-800 shadow-xl',
            }}
          />
        </ThemeProvider>
      </body>
    </html>
  )
}