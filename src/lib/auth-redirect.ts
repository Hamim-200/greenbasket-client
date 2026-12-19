import { ROLE_HOME } from '@/lib/constants'
import type { AppUser } from '@/types'

// Where a user should land after logging in.
export function homeFor(user: AppUser): string {
  if (user.role === 'manager' && user.status === 'pending') return '/dashboard/pending'
  return ROLE_HOME[user.role]
}

// Use the page the user wanted before login, if it is safe and allowed.
export function redirectAfterLogin(user: AppUser, from?: string | null): string {
  if (!from || !from.startsWith('/') || from.startsWith('//')) return homeFor(user)
  if (from === '/login' || from === '/register') return homeFor(user)
  if (from.startsWith('/dashboard') && homeFor(user) === '/dashboard/pending') return '/dashboard/pending'
  return from
}
