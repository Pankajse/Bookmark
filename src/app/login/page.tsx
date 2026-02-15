"use client"

import { createSupabaseClient } from "@/lib/supabase/client"
import Image from "next/image"
import { useState } from "react"

export default function LoginPage() {
  const [loading, setLoading] = useState(false)

  const handleLogin = async () => {
    setLoading(true)
    const supabase = createSupabaseClient()
    const origin = typeof window !== "undefined" ? window.location.origin : ""

    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${origin}/auth/callback`,
      },
    })

    setLoading(false)
  }

  return (
    <div className="relative min-h-screen bg-black flex items-center justify-center overflow-hidden">

      {/* Floating Blobs */}
      <div className="absolute w-72 h-72 bg-white/20 rounded-full blur-3xl top-10 left-10 animate-pulse" />
      <div className="absolute w-96 h-96 bg-pink-300/20 rounded-full blur-3xl bottom-10 right-10 animate-pulse" />

      {/* Glass Card */}
      <div className="relative backdrop-blur-xl bg-white/10 border border-white/20 shadow-2xl rounded-3xl p-10 w-full max-w-md text-white">

        <h1 className="text-4xl font-extrabold text-center mb-3 tracking-tight">
          Smart Bookmarks
        </h1>

        <p className="text-center text-white/80 mb-8">
          Save, organize, and access your links anywhere.
        </p>

        <button
          onClick={handleLogin}
          disabled={loading}
          className="w-full bg-white text-gray-800 font-semibold py-3 px-4 rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-lg flex items-center justify-center gap-3"
        >
          {!loading ? (
            <>
              <Image
                src="/google-logo.svg"
                width={20}
                height={20}
                alt="Google"
                className="w-5 h-5"
              />
              <span>Sign in with Google</span>
            </>
          ) : (
            "Redirecting..."
          )}
        </button>
      </div>
    </div>
  )
}
