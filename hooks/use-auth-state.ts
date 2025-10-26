"use client"

import { useState, useEffect } from "react"

interface User {
  id: number
  name: string
  email: string
}

export function useAuthState() {
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    // Check localStorage for persisted session
    const saved = localStorage.getItem("chatai_user")
    if (saved) {
      try {
        setUser(JSON.parse(saved))
      } catch (err) {
        console.error("Failed to parse saved user:", err)
      }
    }
  }, [])

  function onSignOut() {
    localStorage.removeItem("chatai_user")
    setUser(null)
  }

  return { user, setUser, onSignOut }
}
