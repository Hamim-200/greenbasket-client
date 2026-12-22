import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { AuthContext, type AuthContextValue, type RegisterInput } from '@/context/auth-context'
import { api } from '@/lib/api'
import { authClient } from '@/lib/auth-client'
import { clearTokens, getSessionToken } from '@/lib/token'
import { clearDelivery } from '@/lib/checkout-draft'
import type { ApiResponse, AppUser } from '@/types'

// Better Auth returns { data, error }. This turns an error into a thrown Error
// so pages can simply use try/catch.
function unwrap<T>(result: { data: T | null; error: { message?: string; status?: number } | null }): T {
  if (result.error) throw new Error(result.error.message || 'Authentication failed')
  return result.data as T
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient()
  const [user, setUser] = useState<AppUser | null>(null)
  const [loading, setLoading] = useState(() => Boolean(getSessionToken()))

  // Loads the profile (role, status, store) from our API.
  const refreshUser = useCallback(async () => {
    if (!getSessionToken()) {
      setUser(null)
      return null
    }
    try {
      const { data } = await api.get<ApiResponse<AppUser>>('/users/me')
      setUser(data.data)
      return data.data
    } catch (error) {
      // Session expired, signed out elsewhere or account deactivated.
      clearTokens()
      setUser(null)
      throw error
    }
  }, [])

  // On page load: if a session token was saved, restore the user.
  useEffect(() => {
    if (!getSessionToken()) return
    refreshUser()
      .catch(() => undefined)
      .finally(() => setLoading(false))
  }, [refreshUser])

  const finishSignIn = useCallback(async () => {
    const profile = await refreshUser()
    if (!profile) throw new Error('Could not load your account. Please try again.')
    return profile
  }, [refreshUser])

  const login = useCallback(
    async (email: string, password: string) => {
      unwrap(await authClient.signIn.email({ email, password }))
      return finishSignIn()
    },
    [finishSignIn],
  )

  const register = useCallback(
    async ({ role, storeName, storeAddress, image, ...rest }: RegisterInput) => {
      unwrap(
        await authClient.signUp.email({
          ...rest,
          image: image || undefined,
          role,
          ...(role === 'manager' ? { storeName, storeAddress } : {}),
        }),
      )
      return finishSignIn()
    },
    [finishSignIn],
  )

  const loginWithGoogle = useCallback(
    async (idToken: string) => {
      unwrap(await authClient.signIn.social({ provider: 'google', idToken: { token: idToken } }))
      return finishSignIn()
    },
    [finishSignIn],
  )

  const logout = useCallback(async () => {
    try {
      await authClient.signOut()
    } finally {
      clearTokens()
      setUser(null)
      queryClient.clear() // drop cached cart, orders and stats of this user
      clearDelivery() // and the saved delivery address
    }
  }, [queryClient])

  const value = useMemo<AuthContextValue>(
    () => ({ user, loading, login, register, loginWithGoogle, logout, refreshUser }),
    [user, loading, login, register, loginWithGoogle, logout, refreshUser],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
