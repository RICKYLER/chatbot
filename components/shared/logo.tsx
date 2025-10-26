export function Logo() {
  return (
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold text-sm">
        AI
      </div>
      <div>
        <div className="text-sm font-semibold text-slate-900">Chat AI</div>
        <div className="text-xs text-slate-500">Workspace</div>
      </div>
    </div>
  )
}
