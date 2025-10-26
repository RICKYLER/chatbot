"use client"

interface User {
  id: number
  name: string
  email: string
}

interface ProfileSectionProps {
  user: User
}

export default function ProfileSection({ user }: ProfileSectionProps) {
  return (
    <div className="mt-6">
      <h3 className="text-lg font-semibold">Hello, {user.name}</h3>
      <p className="text-sm text-slate-500">{user.email}</p>

      <div className="mt-6 grid grid-cols-1 gap-3">
        <button
          onClick={() => alert("Open settings (implement)")}
          className="w-full py-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-sm"
        >
          Profile settings
        </button>
      </div>

      <div className="mt-8">
        <h4 className="text-sm text-slate-500 mb-2">Quick actions</h4>
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => alert("New chat (implement)")}
            className="py-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-sm"
          >
            New chat
          </button>
          <button
            onClick={() => alert("Export chats (implement)")}
            className="py-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-sm"
          >
            Export
          </button>
        </div>
      </div>
    </div>
  )
}
