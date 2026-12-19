import { createContext } from 'react'
import type { AppUser } from '@/types'

export interface RegisterInput {
  name: string
  email: string
  password: string
  image?: string
  role: 'customer' | 'manager'
  storeName?: string
  storeAddress?: string
}

export interface AuthContextValue {
  user: AppUser | null
  // true while the saved login is checked on page load. Guards wait for it.
  loading: boolean
  login: (email: string, password: string) => Promise<AppUser>
  register: (input: RegisterInput) => Promise<AppUser>
  loginWithGoogle: (idToken: string) => Promise<AppUser>
  logout: () => Promise<void>
  refreshUser: () => Promise<AppUser | null>
}

export const AuthContext = createContext<AuthContextValue | null>(null)
