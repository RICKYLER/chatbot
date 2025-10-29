"use client"

import { useState, useEffect } from "react"

export interface User {
  id: string | number
  name: string
  email: string
}

export function useAuth() {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  // Load user from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("chat_auth_user")
    if (saved) {
      try {
        setUser(JSON.parse(saved))
      } catch (err) {
        localStorage.removeItem("chat_auth_user")
      }
    }
  }, [])

  const signIn = async (email: string, password: string): Promise<void> => {
    setError("")
    setLoading(true)
    try {
      // TODO: Replace with real backend API call
      await new Promise((res) => setTimeout(res, 700))
      const newUser: User = {
        id: 1,
        name: email.split("@")[0],
        email,
      }
      localStorage.setItem("chat_auth_user", JSON.stringify(newUser))
      setUser(newUser)
      return Promise.resolve()
    } catch (err) {
      setError("Sign in failed. Check your credentials.")
      return Promise.reject(err)
    } finally {
      setLoading(false)
    }
  }

  const signUp = async (name: string, email: string, password: string): Promise<void> => {
    setError("")
    setLoading(true)
    try {
      await new Promise((res) => setTimeout(res, 700))
      const newUser: User = {
        id: Date.now(),
        name: name || email.split("@")[0],
        email,
      }
      localStorage.setItem("chat_auth_user", JSON.stringify(newUser))
      setUser(newUser)
      return Promise.resolve()
    } catch (err) {
      setError("Registration failed. Try again.")
      throw err
    } finally {
      setLoading(false)
    }
  }

  const signInWithSocial = async (provider: "google" | "github" | "facebook"): Promise<void> => {
    setError("")
    setLoading(true)
    try {
      // TODO: Replace with real OAuth flow
      await new Promise((res) => setTimeout(res, 700))
      const newUser: User = {
        id: Date.now(),
        name: `${provider}_user`,
        email: `${provider}@example.com`,
      }
      localStorage.setItem("chat_auth_user", JSON.stringify(newUser))
      setUser(newUser)
      return Promise.resolve()
    } catch (err) {
      setError(`Failed to sign in with ${provider}.`)
      throw err
    } finally {
      setLoading(false)
    }
  }

  const signOut = () => {
    localStorage.removeItem("chat_auth_user")
    setUser(null)
    setError("")
  }

  return {
    user,
    loading,
    error,
    signIn,
    signUp,
    signInWithSocial,
    signOut,
  }
}
