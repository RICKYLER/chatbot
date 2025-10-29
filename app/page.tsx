"use client"

import { useAuth } from "@/hooks/use-auth"
import { AuthContainer } from "@/components/auth/auth-container"
import { ChatContainer } from "@/components/chat/chat-container"

export default function Home() {
  const { user, loading, error, signIn, signUp, signInWithSocial, signOut } = useAuth()

  if (!user) {
    return (
      <div>
        <AuthContainer
          onSignIn={signIn}
          onSignUp={signUp}
          onSocialSignIn={signInWithSocial}
          loading={loading}
          error={error}
        />
      </div>
    )
  }

  return (
    <div>
      <ChatContainer user={user} onSignOut={signOut} />
    </div>
  )
}
