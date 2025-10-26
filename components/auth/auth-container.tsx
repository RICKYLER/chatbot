"use client"

import { useState } from "react"
import { SocialAuthButtons } from "./social-auth-buttons"
import { SignInForm } from "./sign-in-form"
import { SignUpForm } from "./sign-up-form"
import { Logo } from "../shared/logo"

interface AuthContainerProps {
  onSignIn: (email: string, password: string) => Promise<void>
  onSignUp: (name: string, email: string, password: string) => Promise<void>
  onSocialSignIn: (provider: "google" | "github" | "facebook") => Promise<void>
  loading?: boolean
  error?: string
}

export function AuthContainer({ onSignIn, onSignUp, onSocialSignIn, loading, error }: AuthContainerProps) {
  const [isRegistering, setIsRegistering] = useState(false)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
        <div className="mb-8">
          <Logo />
        </div>

        <div className="mb-6">
          <h2 className="text-2xl font-semibold text-slate-900">
            {isRegistering ? "Create an account" : "Welcome back"}
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            {isRegistering ? "Sign up to start chatting with AI" : "Sign in to access your Chat AI workspace"}
          </p>
        </div>

        <div className="space-y-6">
          <SocialAuthButtons onSocialSignIn={onSocialSignIn} disabled={loading} />

          <div className="flex items-center gap-3">
            <span className="h-px bg-slate-200 flex-1" />
            <span className="text-xs text-slate-400">or continue with</span>
            <span className="h-px bg-slate-200 flex-1" />
          </div>

          {isRegistering ? (
            <SignUpForm
              onSignUp={onSignUp}
              onToggleMode={() => setIsRegistering(false)}
              loading={loading}
              error={error}
            />
          ) : (
            <SignInForm
              onSignIn={onSignIn}
              onToggleMode={() => setIsRegistering(true)}
              loading={loading}
              error={error}
            />
          )}

          <p className="text-xs text-slate-400 text-center">
            By continuing you agree to our{" "}
            <a href="#" className="underline hover:text-slate-600">
              Terms
            </a>{" "}
            and{" "}
            <a href="#" className="underline hover:text-slate-600">
              Privacy Policy
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  )
}
