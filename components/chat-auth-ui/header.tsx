"use client"

import Logo from "./logo"

interface User {
  id: number
  name: string
  email: string
}

interface HeaderProps {
  user: User | null
  onSignOut: () => void
}

export default function Header({ user, onSignOut }: HeaderProps) {
  return (
    <div className="flex items-center justify-between mb-6">
      <Logo />
      <div className="flex items-center gap-3">
        {user ? (
          <div className="flex items-center gap-3">
            <div className="text-sm text-slate-600">{user.name}</div>
            <button onClick={onSignOut} className="px-3 py-2 rounded-md border text-sm hover:bg-slate-50">
              Logout
            </button>
          </div>
        ) : (
          <div className="text-sm text-slate-500">No account</div>
        )}
      </div>
    </div>
  )
}
