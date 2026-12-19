// Shared TypeScript types used across the client.

export type Role = 'customer' | 'manager' | 'admin'

export type UserStatus = 'active' | 'pending' | 'inactive'

export interface StoreSummary {
  _id: string
  name: string
  slug: string
  address: string
  isActive: boolean
}

// The logged-in user, as returned by GET /api/users/me
export interface AppUser {
  id: string
  name: string
  email: string
  image?: string | null
  role: Role
  status: UserStatus
  phone?: string | null
  createdAt?: string
  store?: StoreSummary | null // managers only
}

// Every API response from our server has this shape
export interface ApiResponse<T> {
  success: boolean
  message: string
  data: T
  meta?: PaginationMeta
}

export interface PaginationMeta {
  page: number
  limit: number
  total: number
  totalPages: number
}
