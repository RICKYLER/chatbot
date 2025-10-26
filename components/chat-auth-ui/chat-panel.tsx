"use client"

import type React from "react"
import { useState } from "react"

interface User {
  id: number
  name: string
  email: string
}

interface ChatPanelProps {
  user: User | null
}

export default function ChatPanel({ user }: ChatPanelProps) {
  const [message, setMessage] = useState("")

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault()
    if (!user) return
    alert("Send message (implement)")
    setMessage("")
  }

  return (
    <div className="bg-gradient-to-br from-slate-100 to-white p-6 md:p-12">
      <div className="h-full flex flex-col">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-semibold">Chat AI Workspace</h2>
            <p className="text-xs text-slate-500">
              A place to chat with your custom assistant. Connect your ChatGPT API or websocket below.
            </p>
          </div>

          <div className="text-xs text-slate-400">
            Status: <span className="font-medium text-emerald-600">Connected</span>
          </div>
        </div>

        <div className="flex-1 rounded-xl border border-slate-100 bg-white p-4 overflow-auto">
          <div className="text-sm text-slate-400">
            This is a chat placeholder. Plug in your chat component or API integration here.
          </div>

          {/* Example message bubbles */}
          <div className="mt-4 space-y-3">
            <div className="max-w-xs bg-indigo-600 text-white px-3 py-2 rounded-xl text-sm">
              Hi there! I'm your assistant. Ask me anything.
            </div>
            <div className="max-w-xs bg-slate-100 px-3 py-2 rounded-xl text-sm">Hello! Show me the project status.</div>
          </div>
        </div>

        <form onSubmit={handleSendMessage} className="mt-4 flex gap-3">
          <input
            placeholder={user ? "Type a message..." : "Sign in to chat"}
            disabled={!user}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:bg-slate-50"
          />
          <button
            disabled={!user}
            className="px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-50 text-sm"
          >
            Send
          </button>
        </form>

        <div className="mt-4 text-xs text-slate-400">
          Tip: replace the alert handlers with real API calls to your ChatGPT backend.
        </div>
      </div>
    </div>
  )
}
