import { useState } from 'react'
import { GoogleLogin } from '@react-oauth/google'
import { Loader2 } from 'lucide-react'
import { toast } from 'sonner'
import { useAuth } from '@/hooks/useAuth'
import { getErrorMessage } from '@/lib/errors'
import type { AppUser } from '@/types'

export const GOOGLE_ENABLED = Boolean(import.meta.env.VITE_GOOGLE_CLIENT_ID)

interface GoogleButtonProps {
  onSuccess: (user: AppUser) => void
  text?: 'signin_with' | 'signup_with' | 'continue_with'
}

// Google's official button. It gives us an ID token, which Better Auth
// verifies on the server. No redirect, so it works across our two domains.
export function GoogleButton({ onSuccess, text = 'continue_with' }: GoogleButtonProps) {
  const { loginWithGoogle } = useAuth()
  const [busy, setBusy] = useState(false)

  if (!GOOGLE_ENABLED) return null

  return (
    <div className="relative flex min-h-10 justify-center">
      {busy && (
        <div className="absolute inset-0 z-10 flex items-center justify-center rounded-md bg-background/80 text-sm">
          <Loader2 className="mr-2 size-4 animate-spin" /> Signing in with Google...
        </div>
      )}
      <GoogleLogin
        text={text}
        shape="rectangular"
        width="320"
        onSuccess={async ({ credential }) => {
          if (!credential) return toast.error('Google did not return a sign-in token. Please try again.')
          setBusy(true)
          try {
            const user = await loginWithGoogle(credential)
            toast.success(`Welcome, ${user.name.split(' ')[0]}!`)
            onSuccess(user)
          } catch (error) {
            toast.error(getErrorMessage(error, 'Google sign-in failed'))
          } finally {
            setBusy(false)
          }
        }}
        onError={() => toast.error('Google sign-in was cancelled or failed')}
      />
    </div>
  )
}
