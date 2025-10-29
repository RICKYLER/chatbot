"use client"
import type { User } from "@/hooks/use-auth"

interface ChatHeaderProps {
  user: User
  onSignOut: () => void
  onToggleSidebar?: () => void
}

export function ChatHeader({ user, onSignOut, onToggleSidebar }: ChatHeaderProps) {
  return (
    <div className="flex items-center justify-between px-4 md:px-6 py-4 border-b border-slate-200 bg-white">
      <div className="flex items-center">
        {onToggleSidebar && (
          <button
            onClick={() => onToggleSidebar?.()}
            className="md:hidden mr-3 px-3 py-2 rounded-lg border border-slate-200 text-sm hover:bg-slate-50"
          >
            ☰
          </button>
        )}
        <h1 className="text-lg font-semibold text-slate-900">Chat AI Workspace</h1>
        <p className="text-xs text-slate-500">Connected</p>
      </div>

      <div className="flex items-center gap-3 md:gap-4">
        <div className="hidden sm:block text-right">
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
