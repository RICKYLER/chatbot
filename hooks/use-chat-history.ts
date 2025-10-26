"use client"

import { useState, useEffect } from "react"

export interface ChatSession {
  id: string
  title: string
  createdAt: Date
  messageCount: number
}

export function useChatHistory() {
  const [sessions, setSessions] = useState<ChatSession[]>([])

  // Load sessions from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("chat_sessions")
    if (saved) {
      try {
        const parsed = JSON.parse(saved)
        setSessions(parsed.map((s: any) => ({ ...s, createdAt: new Date(s.createdAt) })))
      } catch (err) {
        console.error("Failed to load chat sessions")
      }
    }
  }, [])

  const addSession = (title: string) => {
    const newSession: ChatSession = {
      id: Date.now().toString(),
      title,
      createdAt: new Date(),
      messageCount: 0,
    }
    const updated = [newSession, ...sessions]
    setSessions(updated)
    localStorage.setItem("chat_sessions", JSON.stringify(updated))
    return newSession
  }

  const deleteSession = (id: string) => {
    const updated = sessions.filter((s) => s.id !== id)
    setSessions(updated)
    localStorage.setItem("chat_sessions", JSON.stringify(updated))
  }

  const updateSessionMessageCount = (id: string, count: number) => {
    const updated = sessions.map((s) => (s.id === id ? { ...s, messageCount: count } : s))
    setSessions(updated)
    localStorage.setItem("chat_sessions", JSON.stringify(updated))
  }

  return {
    sessions,
    addSession,
    deleteSession,
    updateSessionMessageCount,
  }
}
