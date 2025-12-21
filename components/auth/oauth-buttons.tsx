"use client"

import { useState } from "react"
import { signIn } from "next-auth/react"

export function OAuthButtons() {
  const [isLoading, setIsLoading] = useState<string | null>(null)

  const handleOAuthSignIn = async (provider: string) => {
    setIsLoading(provider)
    try {
      await signIn(provider, { callbackUrl: "/dashboard" })
    } catch (error) {
      console.error("OAuth sign in error:", error)
    } finally {
      setIsLoading(null)
    }
  }

  return (
    <div className="flex gap-4">
      {/* Google */}
      <button
        className="btn-social group relative overflow-hidden"
        onClick={() => handleOAuthSignIn("google")}
        disabled={isLoading === "google"}
      >
        {isLoading === "google" ? (
          <span className="material-symbols-outlined text-xl animate-spin text-primary">progress_activity</span>
        ) : (
          <img 
            alt="Google logo" 
            className="h-6 w-6 transition-transform duration-300 group-hover:scale-110" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQiWwDI2tskJ07eqbw5BjD6KYGKIkUZxNOz_GvAumDaHI6U0leShCXCz0nV2zFSsCz6a6wF9mBzkP1YCnGKZt8tqr-JKwhPw9hooinNOFApuvQe3pE03pd9gl3nwhr-LAzBPCkcvcEGcXzchaqwKRGUeZ8rjtIJ2w04GjD_6UHGeePjzRDFSx8PpzvBYp-4zIcg_OgKMxm6xS8Cy3aESwXvCO3gmEABxlCxJs_iQzhZoyXRF6o5ChH0Uv1jV76ToCqL45m7zswPTQ"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
      </button>

      {/* GitHub */}
      <button
        className="btn-social group relative overflow-hidden"
        onClick={() => handleOAuthSignIn("github")}
        disabled={isLoading === "github"}
      >
        {isLoading === "github" ? (
          <span className="material-symbols-outlined text-xl animate-spin text-primary">progress_activity</span>
        ) : (
          <svg className="h-6 w-6 text-black dark:text-white transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
          </svg>
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
      </button>

      {/* Facebook */}
      <button className="btn-social group relative overflow-hidden">
        <svg 
          aria-hidden="true" 
          className="h-6 w-6 text-[#1877F2] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-12" 
          fill="currentColor" 
          viewBox="0 0 24 24"
        >
          <path 
            clipRule="evenodd" 
            d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" 
            fillRule="evenodd"
          />
        </svg>
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
      </button>
    </div>
  )
}