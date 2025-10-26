"use client"

import type React from "react"
import { useState } from "react"

interface SignInFormProps {
  onSignIn: (email: string, password: string) => Promise<void>
  onToggleMode: () => void
  loading?: boolean
  error?: string
}

export function SignInForm({ onSignIn, onToggleMode, loading, error }: SignInFormProps) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    await onSignIn(email, password)
    if (!error) {
      setEmail("")
      setPassword("")
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-xs font-medium text-slate-700 mb-1">Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          placeholder="you@company.com"
        />
      </div>

      <div>
        <label className="block text-xs font-medium text-slate-700 mb-1">Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          minLength={6}
          className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          placeholder="Minimum 6 characters"
        />
      </div>

      {error && <div className="text-sm text-red-600">{error}</div>}

      <div className="flex items-center justify-between gap-3">
        <button
          disabled={loading}
          type="submit"
          className="flex-1 py-2 rounded-lg bg-indigo-600 text-white font-semibold hover:bg-indigo-700 disabled:opacity-50"
        >
          {loading ? "Signing in..." : "Sign in"}
        </button>
        <button
          type="button"
          onClick={onToggleMode}
          className="px-4 py-2 rounded-lg border border-slate-200 hover:bg-slate-50"
        >
          Create account
        </button>
      </div>
    </form>
  )
}
