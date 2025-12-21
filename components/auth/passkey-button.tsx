"use client"

import { useState, useEffect } from "react"

interface PublicKeyCredentialWithResponse extends PublicKeyCredential {
  response: AuthenticatorAttestationResponse
}

export function PasskeyButton() {
  const [isLoading, setIsLoading] = useState(false)
  const [isSupported, setIsSupported] = useState(false)

  useEffect(() => {
    // Kiểm tra WebAuthn support
    if (typeof window !== 'undefined' && window.PublicKeyCredential) {
      setIsSupported(true)
    }
  }, [])

  const handlePasskeyAuth = async () => {
    if (!isSupported) {
      alert("Trình duyệt của bạn không hỗ trợ Passkey")
      return
    }

    setIsLoading(true)
    
    try {
      // Tạo challenge từ server
      const challengeResponse = await fetch("/api/auth/passkey/challenge", {
        method: "POST",
      })
      
      if (!challengeResponse.ok) {
        throw new Error("Không thể tạo challenge")
      }
      
      const { challenge, allowCredentials } = await challengeResponse.json()
      
      // Tạo credential
      const credential = await navigator.credentials.create({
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
      }) as PublicKeyCredentialWithResponse | null

      if (credential) {
        // Gửi credential đến server để xác thực
        const authResponse = await fetch("/api/auth/passkey/verify", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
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
          window.location.href = "/dashboard"
        } else {
          throw new Error("Xác thực thất bại")
        }
      }
    } catch (error) {
      console.error("Passkey error:", error)
      alert("Có lỗi xảy ra với Passkey. Vui lòng thử lại.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <button 
      className="flex h-12 w-12 items-center justify-center rounded-full text-primary/80 hover:bg-primary/10 transition-colors disabled:opacity-50"
      onClick={handlePasskeyAuth}
      disabled={!isSupported || isLoading}
      title={isSupported ? "Đăng nhập với Passkey" : "Passkey không được hỗ trợ"}
    >
      <span className="material-symbols-outlined text-4xl">
        {isLoading ? "hourglass_empty" : isSupported ? "face" : "face_retouching_off"}
      </span>
    </button>
  )
}