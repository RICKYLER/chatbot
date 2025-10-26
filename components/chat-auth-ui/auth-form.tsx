"use client"

import type React from "react"

interface AuthFormProps {
  isRegistering: boolean
  loading: boolean
  form: { name: string; email: string; password: string }
  updateField: (e: React.ChangeEvent<HTMLInputElement>) => void
  error: string
  onSubmit: (e: React.FormEvent) => Promise<void>
  onToggle: () => void
}

export default function AuthForm({
  isRegistering,
  loading,
  form,
  updateField,
  error,
  onSubmit,
  onToggle,
}: AuthFormProps) {
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      {isRegistering && (
        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1">Full name</label>
          <input
            name="name"
            value={form.name}
            onChange={updateField}
            required
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="Your name"
          />
        </div>
      )}

      <div>
        <label className="block text-xs font-medium text-slate-700 mb-1">Email</label>
        <input
          name="email"
          value={form.email}
          onChange={updateField}
          required
          type="email"
          className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          placeholder="you@company.com"
        />
      </div>

      <div>
        <label className="block text-xs font-medium text-slate-700 mb-1">Password</label>
        <input
          name="password"
          value={form.password}
          onChange={updateField}
          required
          type="password"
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
          {loading ? "Working..." : isRegistering ? "Create account" : "Sign in"}
        </button>
        <button
          type="button"
          onClick={onToggle}
          className="px-4 py-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-sm"
        >
          {isRegistering ? "Have an account?" : "Create account"}
        </button>
      </div>
    </form>
  )
}
