"use client"

interface SocialButtonsProps {
  onClick: (provider: string) => void
  disabled: boolean
}

export default function SocialButtons({ onClick, disabled }: SocialButtonsProps) {
  return (
    <div className="grid grid-cols-3 gap-3">
      <button
        disabled={disabled}
        onClick={() => onClick("Google")}
        className="flex items-center justify-center gap-2 py-2 rounded-lg border border-slate-200 hover:bg-slate-50 disabled:opacity-50"
      >
        <svg width="16" height="16" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M44.5 20H24v8.5h11.9C34.6 32.9 30.1 36 24 36c-7.7 0-14-6.3-14-14s6.3-14 14-14c3.7 0 7.1 1.4 9.7 3.7l6.8-6.8C36 3.6 30.3 1 24 1 11.3 1 1 11.3 1 24s10.3 23 23 23 23-10.3 23-23c0-1.6-.2-3.2-.5-4.7z"
            fill="#EA4335"
          />
        </svg>
        <span className="text-xs hidden sm:inline">Google</span>
      </button>

      <button
        disabled={disabled}
        onClick={() => onClick("GitHub")}
        className="flex items-center justify-center gap-2 py-2 rounded-lg border border-slate-200 hover:bg-slate-50 disabled:opacity-50"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M12 .5C5.7.5.9 5.3.9 11.6c0 4.6 3 8.5 7.2 9.9.5.1.7-.2.7-.5v-1.8c-2.9.6-3.5-1.2-3.5-1.2-.5-1.3-1.2-1.6-1.2-1.6-1-.7.1-.7.1-.7 1.1.1 1.7 1.1 1.7 1.1 1 .1 1.6.7 1.9 1.1.6-1 .1-1.9.3-2.5-2.3-.3-4.8-1.1-4.8-4.9 0-1.1.4-2 1-2.8-.1-.3-.4-1.4.1-2.9 0 0 .8-.2 2.8 1a9.7 9.7 0 012.6-.3c.9 0 1.9.1 2.6.3 2-.1 2.8-1 2.8-1 .5 1.5.2 2.6.1 2.9.6.8 1 1.7 1 2.8 0 3.9-2.5 4.6-4.9 4.9.2.2.4.6.4 1.2v1.9c0 .3.2.6.7.5 4.2-1.4 7.2-5.3 7.2-9.9C23 5.3 18.3.5 12 .5z"
            fill="#111"
          />
        </svg>
        <span className="text-xs hidden sm:inline">GitHub</span>
      </button>

      <button
        disabled={disabled}
        onClick={() => onClick("Facebook")}
        className="flex items-center justify-center gap-2 py-2 rounded-lg border border-slate-200 hover:bg-slate-50 disabled:opacity-50"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M22 12a10 10 0 10-11.5 9.9v-7H8.2v-2.9h2.3V9.1c0-2.3 1.4-3.6 3.5-3.6 1 0 2 .1 2 .1v2.2h-1.1c-1.1 0-1.5.7-1.5 1.4v1.6h2.6l-.4 2.9h-2.2v7A10 10 0 0022 12z"
            fill="#1877F2"
          />
        </svg>
        <span className="text-xs hidden sm:inline">Facebook</span>
      </button>
    </div>
  )
}
