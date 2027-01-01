"use client"

import { useState, useEffect } from "react"
import { Fingerprint, Loader2 } from "lucide-react"
import { toast } from "sonner"

interface PublicKeyCredentialWithResponse extends PublicKeyCredential {
  response: AuthenticatorAttestationResponse
}

export function PasskeyButton() {
  const [isLoading, setIsLoading] = useState(false)
  const [isSupported, setIsSupported] = useState(false)

  useEffect(() => {
    if (typeof window !== "undefined" && window.PublicKeyCredential) {
      setIsSupported(true)
    }
  }, [])

  const handlePasskeyAuth = async () => {
    if (!isSupported) {
      toast.error("Trình duyệt của bạn không hỗ trợ Passkey / WebAuthn")
      return
    }

    setIsLoading(true)

    try {
      const challengeResponse = await fetch("/api/auth/passkey/challenge", {
        method: "POST",
      })

      if (!challengeResponse.ok) {
        throw new Error("Không thể tạo challenge")
      }

      const { challenge } = await challengeResponse.json()

      const credential = (await navigator.credentials.create({
        publicKey: {
          challenge: new Uint8Array(challenge),
          rp: {
            name: "ModernAuth",
            id: window.location.hostname,
          },
          user: {
            id: new Uint8Array(16),
            name: "user@example.com",
            displayName: "User",
          },
          pubKeyCredParams: [
            { alg: -7, type: "public-key" },
            { alg: -257, type: "public-key" },
          ],
          authenticatorSelection: {
            authenticatorAttachment: "platform",
            userVerification: "required",
          },
          timeout: 60000,
          attestation: "direct",
        },
      })) as PublicKeyCredentialWithResponse | null

      if (credential) {
        const authResponse = await fetch("/api/auth/passkey/verify", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            credential: {
              id: credential.id,
              rawId: Array.from(new Uint8Array(credential.rawId)),
              response: {
                clientDataJSON: Array.from(new Uint8Array(credential.response.clientDataJSON)),
                attestationObject: Array.from(new Uint8Array(credential.response.attestationObject)),
              },
              type: credential.type,
            },
          }),
        })

        if (authResponse.ok) {
          toast.success("Xác thực Passkey thành công!")
          window.location.href = "/dashboard"
        } else {
          throw new Error("Xác thực thất bại")
        }
      }
    } catch {
      toast.error("Xác thực Passkey bị hủy hoặc không khả dụng trên thiết bị này")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <button
      type="button"
      onClick={handlePasskeyAuth}
      disabled={!isSupported || isLoading}
      className="flex w-full items-center justify-center gap-2.5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/80 dark:bg-neutral-800/50 py-2.5 px-4 text-xs font-semibold text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {isLoading ? (
        <Loader2 className="h-4 w-4 animate-spin text-primary" />
      ) : (
        <Fingerprint className="h-4 w-4 text-primary" />
      )}
      <span>
        {isSupported ? "Đăng nhập bằng Passkey / Sinh trắc học" : "Passkey không được hỗ trợ"}
      </span>
    </button>
  )
}
