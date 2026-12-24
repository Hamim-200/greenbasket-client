// Shapes returned by /api/admin/* and /api/stats/admin
import type { UserStatus } from '@/types'
import type { OrderStatus } from '@/types/order'

export interface AdminManager {
  _id: string
  name: string
  email: string
  image?: string
  phone?: string
  status: UserStatus
  createdAt: string
  store: { _id: string; name: string; slug: string; address: string; isActive: boolean; productCount: number } | null
}

export type TransactionStatus = 'Pending' | 'Success' | 'Failed' | 'Cancelled'

export interface AdminTransaction {
  _id: string
  tranId: string
  checkoutId: string
  amount: number
  currency: string
  status: TransactionStatus
  paymentStatus: string
  paymentIntentId: string | null
  failureReason: string
  paidAt: string | null
  createdAt: string
  customer: { _id: string; name: string; email: string } | null
  orders: { _id: string; orderNumber: string; total: number; store: { name: string } | null }[]
}

export interface AdminStats {
  totalCustomers: number
  totalManagers: number
  pendingManagers: number
  totalStores: number
  activeStores: number
  totalProducts: number
  totalOrders: number
  pendingOrders: number
  deliveredOrders: number
  totalRevenue: number
  successfulPayments: number
  ordersByStatus: { status: OrderStatus; count: number }[]
  salesSeries: { date: string; sales: number; orders: number }[]
  topStores: { name: string; sales: number; orders: number }[]
}
