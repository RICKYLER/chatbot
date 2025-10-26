"use client"
import type { User } from "@/hooks/use-auth"

interface ChatHeaderProps {
  user: User
  onSignOut: () => void
}

export function ChatHeader({ user, onSignOut }: ChatHeaderProps) {
  return (
    <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-white">
      <div>
        <h1 className="text-lg font-semibold text-slate-900">Chat AI Workspace</h1>
        <p className="text-xs text-slate-500">Connected</p>
      </div>

      <div className="flex items-center gap-4">
        <div className="text-right">
          <p className="text-sm font-medium text-slate-900">{user.name}</p>
          <p className="text-xs text-slate-500">{user.email}</p>
        </div>
        <button onClick={onSignOut} className="px-3 py-2 rounded-lg border border-slate-200 text-sm hover:bg-slate-50">
          Sign out
        </button>
      </div>
    </div>
  )
}
