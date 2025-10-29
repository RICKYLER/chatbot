"use client"

import { useState } from "react"
import { Trash2, Plus, MessageSquare, Calculator } from "lucide-react"
import type { ChatSession } from "@/hooks/use-chat-history"

interface ChatSidebarProps {
  sessions: ChatSession[]
  currentSessionId?: string
  onSelectSession: (id: string) => void
  onNewChat: () => void
  onDeleteSession: (id: string) => void
  onModelChange: (model: string) => void
  currentModel: string
  onMathModeChange?: (enabled: boolean) => void
  mathModeEnabled?: boolean
  variant?: "sidebar" | "drawer"
  showCollapseToggle?: boolean
}

export function ChatSidebar({
  sessions,
  currentSessionId,
  onSelectSession,
  onNewChat,
  onDeleteSession,
  onModelChange,
  currentModel,
  onMathModeChange,
  mathModeEnabled = false,
  variant = "sidebar",
  showCollapseToggle = true,
}: ChatSidebarProps) {
  const [isOpen, setIsOpen] = useState(true)
  const isDrawer = variant === "drawer"

  const aiModels = [
    { id: "qwen3-235b", name: "Venice Large 1.1 (Qwen)", provider: "Venice AI" },
    { id: "llama-3.3-70b", name: "Llama 3.3 70B", provider: "Venice AI" },
    { id: "llama-3.3-70b-math", name: "Llama 3.3 70B (Math)", provider: "Venice AI" },
    { id: "mistral-31-24b", name: "Venice Medium 3.1", provider: "Venice AI" },
    { id: "venice-uncensored", name: "Venice Uncensored", provider: "Venice AI" },
  ]

  return (
    <div
      className={`${isDrawer ? "w-64" : isOpen ? "w-64" : "w-20"} bg-slate-900 text-white flex flex-col transition-all duration-300 border-r border-slate-700 h-full`}
    >
      {/* Header */}
      <div className="p-4 border-b border-slate-700">
        {showCollapseToggle && !isDrawer && (
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="w-full text-left hover:bg-slate-800 p-2 rounded transition"
          >
            {isOpen ? "☰" : "→"}
          </button>
        )}
      </div>

      {/* New Chat Button */}
      {isOpen && (
        <button
          onClick={onNewChat}
          className="m-4 flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg transition"
        >
          <Plus size={18} />
          New Chat
        </button>
      )}

      {/* AI Model Selector */}
      {isOpen && (
        <div className="px-4 py-3 border-b border-slate-700">
          <label className="text-xs font-semibold text-slate-400 block mb-2">AI Model (Venice AI)</label>
          <select
            value={currentModel}
            onChange={(e) => onModelChange(e.target.value)}
            className="w-full bg-slate-800 text-white text-sm px-3 py-2 rounded border border-slate-700 hover:border-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            {aiModels.map((model) => (
              <option key={model.id} value={model.id}>
                {model.name}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Math Mode Toggle */}
      {isOpen && (
        <div className="px-4 py-3 border-b border-slate-700">
          <label className="flex items-center gap-2 cursor-pointer group">
            <input
              type="checkbox"
              checked={mathModeEnabled}
              onChange={(e) => onMathModeChange?.(e.target.checked)}
              className="w-4 h-4 rounded border-slate-600 bg-slate-800 cursor-pointer"
            />
            <div className="flex items-center gap-2">
              <Calculator size={16} className="text-amber-400" />
              <span className="text-xs font-semibold text-slate-300 group-hover:text-white transition">Math Mode</span>
            </div>
          </label>
          <p className="text-xs text-slate-500 mt-2">
            {mathModeEnabled ? "✓ Accurate math solving enabled" : "Enable for precise calculations"}
          </p>
        </div>
      )}

      {/* Chat History */}
      <div className="flex-1 overflow-y-auto">
        {isOpen && (
          <div className="p-4">
            <h3 className="text-xs font-semibold text-slate-400 mb-3">History</h3>
            {sessions.length === 0 ? (
              <p className="text-xs text-slate-500">No chat history yet</p>
            ) : (
              <div className="space-y-2">
                {sessions.map((session) => (
                  <div
                    key={session.id}
                    className={`group p-3 rounded-lg cursor-pointer transition ${
                      currentSessionId === session.id ? "bg-indigo-600 text-white" : "hover:bg-slate-800 text-slate-300"
                    }`}
                  >
                    <div onClick={() => onSelectSession(session.id)} className="flex items-start gap-2 mb-1">
                      <MessageSquare size={14} className="mt-1 flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm truncate font-medium">{session.title}</p>
                        <p className="text-xs opacity-70">{session.messageCount} messages</p>
                      </div>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        onDeleteSession(session.id)
                      }}
                      className="opacity-0 group-hover:opacity-100 text-xs text-red-400 hover:text-red-300 transition"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
