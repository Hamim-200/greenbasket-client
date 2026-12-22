// Shapes returned by /api/manager/* and /api/stats/manager
import type { CategoryRef } from '@/types/catalog'
import type { Order, OrderStatus } from '@/types/order'

export interface ManagerProduct {
  _id: string
  name: string
  description: string
  image: string
  category: CategoryRef
  unit: string
  price: number
  discountPrice: number | null
  finalPrice: number
  discountPercent: number
  stock: number
  isFeatured: boolean
  isActive: boolean
  createdAt: string
}

export type StockFilter = 'all' | 'available' | 'low' | 'out'

export interface StoreOrder extends Omit<Order, 'store'> {
  customer: { _id: string; name: string; email: string } | null
  nextStatuses: OrderStatus[]
}

export interface ManagerStats {
  store: { _id: string; name: string }
  totalProducts: number
  availableProducts: number
  lowStockProducts: number
  outOfStockProducts: number
  totalOrders: number
  pendingOrders: number
  completedOrders: number
  totalSales: number
  ordersByStatus: { status: OrderStatus; count: number }[]
  salesSeries: { date: string; sales: number; orders: number }[]
}

// What the Add/Edit form sends (as multipart/form-data)
export interface ProductFormValues {
  name: string
  description: string
  category: string
  unit: string
  price: string
  discountPrice: string
  stock: string
  isFeatured: boolean
  isActive: boolean
  imageUrl: string
}
