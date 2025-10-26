"use client"

import type React from "react"
import { useState } from "react"
import Header from "./header"
import AuthPanel from "./auth-panel"
import ChatPanel from "./chat-panel"
import { useAuthState } from "@/hooks/use-auth-state"

export default function ChatAuthUI() {
  const { user, setUser, onSignOut } = useAuthState()
  const [isRegistering, setIsRegistering] = useState(false)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({ name: "", email: "", password: "" })
  const [error, setError] = useState("")

  function updateField(e: React.ChangeEvent<HTMLInputElement>) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  async function onRegister(e: React.FormEvent) {
    e.preventDefault()
    setError("")
    setLoading(true)
    try {
      // TODO: Replace with call to your backend register endpoint
      await fakeNetworkDelay()
      const newUser = {
        id: Date.now(),
        name: form.name || form.email.split("@")[0],
        email: form.email,
      }
      localStorage.setItem("chatai_user", JSON.stringify(newUser))
      setUser(newUser)
      setForm({ name: "", email: "", password: "" })
    } catch (err) {
      setError("Registration failed. Try again.")
    } finally {
      setLoading(false)
    }
  }

  async function onSignIn(e: React.FormEvent) {
    e.preventDefault()
    setError("")
    setLoading(true)
    try {
      // TODO: Replace with real auth call
      await fakeNetworkDelay()
      const logged = {
        id: 1,
        name: form.email.split("@")[0],
        email: form.email,
      }
      localStorage.setItem("chatai_user", JSON.stringify(logged))
      setUser(logged)
      setForm({ name: "", email: "", password: "" })
    } catch (err) {
      setError("Sign in failed. Check credentials.")
    } finally {
      setLoading(false)
    }
  }

  async function onSocialSignIn(provider: string) {
    setError("")
    setLoading(true)
    try {
      // IMPORTANT: This is a placeholder. Implement real OAuth redirect or popup to your backend.
      await fakeNetworkDelay()
      const socialUser = {
        id: Date.now(),
        name: provider + "_user",
        email: provider + "@example.com",
      }
      localStorage.setItem("chatai_user", JSON.stringify(socialUser))
      setUser(socialUser)
    } catch (err) {
      setError(`Failed to sign in with ${provider}.`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 md:p-6">
      <div className="w-full max-w-5xl bg-white shadow-xl rounded-2xl overflow-hidden grid md:grid-cols-2">
        {/* Left - Auth / Profile */}
        <div className="p-6 md:p-12">
          <Header user={user} onSignOut={onSignOut} />

          <AuthPanel
            user={user}
            isRegistering={isRegistering}
            setIsRegistering={setIsRegistering}
            loading={loading}
            form={form}
            updateField={updateField}
            error={error}
            onSignIn={onSignIn}
            onRegister={onRegister}
            onSocialSignIn={onSocialSignIn}
          />
        </div>

        {/* Right - Chat area */}
        <ChatPanel user={user} />
      </div>
    </div>
  )
}

async function fakeNetworkDelay() {
  return new Promise((res) => setTimeout(res, 700))
}
