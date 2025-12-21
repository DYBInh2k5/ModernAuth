import { ThemeToggle } from "@/components/theme-toggle"

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 relative overflow-hidden">
      {/* Enhanced Background Decorations */}
      <div className="absolute -top-20 -right-20 h-80 w-80 rounded-full bg-red-500/10 blur-[100px] animate-pulse"></div>
      <div className="absolute top-40 -left-20 h-60 w-60 rounded-full bg-red-500/5 blur-[80px] animate-pulse" style={{animationDelay: '-2s'}}></div>
      <div className="absolute bottom-20 right-40 h-40 w-40 rounded-full bg-red-500/8 blur-[60px] animate-pulse" style={{animationDelay: '-4s'}}></div>
      
      {/* Theme Toggle */}
      <div className="absolute top-6 right-6 z-10">
        <ThemeToggle />
      </div>
      
      {/* Main Content Container */}
      <div className="flex flex-1 flex-col justify-center px-6 py-8 sm:mx-auto sm:w-full sm:max-w-md min-h-screen relative z-10">
        <div className="animate-fade-in">
          {children}
        </div>
      </div>
    </div>
  )
}