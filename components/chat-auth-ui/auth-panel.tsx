"use client"

import type React from "react"
import SocialButtons from "./social-buttons"
import AuthForm from "./auth-form"
import ProfileSection from "./profile-section"

interface User {
  id: number
  name: string
  email: string
}

interface AuthPanelProps {
  user: User | null
  isRegistering: boolean
  setIsRegistering: (value: boolean) => void
  loading: boolean
  form: { name: string; email: string; password: string }
  updateField: (e: React.ChangeEvent<HTMLInputElement>) => void
  error: string
  onSignIn: (e: React.FormEvent) => Promise<void>
  onRegister: (e: React.FormEvent) => Promise<void>
  onSocialSignIn: (provider: string) => Promise<void>
}

export default function AuthPanel({
  user,
  isRegistering,
  setIsRegistering,
  loading,
  form,
  updateField,
  error,
  onSignIn,
  onRegister,
  onSocialSignIn,
}: AuthPanelProps) {
  if (user) {
    return <ProfileSection user={user} />
  }

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-2">{isRegistering ? "Create an account" : "Welcome back"}</h2>
      <p className="text-sm text-slate-500 mb-6">Sign in to access your Chat AI workspace.</p>

      <div className="space-y-4">
        <SocialButtons onClick={onSocialSignIn} disabled={loading} />

        <div className="flex items-center gap-3">
          <span className="h-px bg-slate-200 flex-1" />
          <span className="text-xs text-slate-400">or continue with</span>
          <span className="h-px bg-slate-200 flex-1" />
        </div>

        <AuthForm
          isRegistering={isRegistering}
          loading={loading}
          form={form}
          updateField={updateField}
          error={error}
          onSubmit={isRegistering ? onRegister : onSignIn}
          onToggle={() => setIsRegistering(!isRegistering)}
        />

        <p className="text-xs text-slate-400 mt-3">
          By continuing you agree to our{" "}
          <a href="#" className="underline">
            Terms
          </a>{" "}
          and{" "}
          <a href="#" className="underline">
            Privacy Policy
          </a>
          .
        </p>
      </div>
    </div>
  )
}
