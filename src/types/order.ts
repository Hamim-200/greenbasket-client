// Shapes returned by the cart and order API (/api/cart, /api/orders, /api/stats/customer)
import type { CategoryRef, StoreRef } from '@/types/catalog'

export interface CartProduct {
  _id: string
  name: string
  image: string
  unit: string
  price: number
  finalPrice: number
  discountPercent: number
  stock: number
  category: CategoryRef
}

export interface CartLine {
  product: CartProduct
  quantity: number
  lineSubtotal: number
  lineTotal: number
  problem: string | null // e.g. "Only 3 left in stock"
}

// One store's part of the cart. Each one becomes its own order at checkout.
export interface CartStoreGroup {
  store: Pick<StoreRef, '_id' | 'name' | 'slug' | 'address'>
  items: CartLine[]
  subtotal: number
  discount: number
  itemsTotal: number
  deliveryCharge: number
  total: number
  freeDeliveryGap: number
}

export interface CartSummary {
  itemCount: number
  lineCount: number
  subtotal: number
  discount: number
  deliveryCharge: number
  total: number
  hasProblems: boolean
}

export interface Cart {
  items: CartLine[]
  stores: CartStoreGroup[]
  summary: CartSummary
}

export type OrderStatus =
  | 'Pending'
  | 'Confirmed'
  | 'Processing'
  | 'Ready for Delivery'
  | 'Out for Delivery'
  | 'Delivered'
  | 'Cancelled'

export type PaymentMethod = 'cod' | 'online'
export type PaymentStatus = 'Unpaid' | 'Paid' | 'Refund pending'

export interface DeliveryInfo {
  name: string
  phone: string
  address: string
  note?: string
}

export interface OrderItem {
  product: string
  name: string
  image: string
  unit: string
  price: number
  finalPrice: number
  quantity: number
  lineTotal: number
}

export interface Order {
  _id: string
  orderNumber: string
  checkoutId: string
  store: Pick<StoreRef, '_id' | 'name' | 'slug' | 'phone' | 'address'>
  items: OrderItem[]
  delivery: DeliveryInfo
  subtotal: number
  discount: number
  deliveryCharge: number
  total: number
  paymentMethod: PaymentMethod
  paymentStatus: PaymentStatus
  orderStatus: OrderStatus
  statusHistory: { status: OrderStatus; note: string; at: string }[]
  createdAt: string
}

export interface CheckoutResult {
  checkoutId: string
  total: number
  orders: { _id: string; orderNumber: string; total: number }[]
  // Card payments only: where to send the customer, and our payment id
  paymentUrl?: string
  tranId?: string
}

export interface CustomerStats {
  totalOrders: number
  pendingOrders: number
  activeOrders: number
  completedOrders: number
  cancelledOrders: number
  totalSpent: number
  recentOrders: Order[]
}

export type TransactionStatus = 'Pending' | 'Success' | 'Failed' | 'Cancelled'

export interface PaymentResult {
  tranId: string
  status: TransactionStatus
  amount: number
  paidAt: string | null
  failureReason: string
  orders: { _id: string; orderNumber: string; total: number; orderStatus: OrderStatus; paymentStatus: PaymentStatus; store: { name: string } }[]
}
