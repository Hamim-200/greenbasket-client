import { api } from '@/lib/api'
import type { ApiResponse } from '@/types'
import type { Cart, CheckoutResult, CustomerStats, DeliveryInfo, Order, OrderStatus, PaymentMethod } from '@/types/order'

export async function fetchCheckoutPreview() {
  const { data } = await api.get<ApiResponse<Cart>>('/orders/preview')
  return data.data
}

export async function placeCheckout(body: { delivery: DeliveryInfo; paymentMethod: PaymentMethod }) {
  const { data } = await api.post<ApiResponse<CheckoutResult>>('/orders/checkout', body)
  return data
}

export interface MyOrdersFilters {
  status?: OrderStatus
  page?: number
  limit?: number
}

export async function fetchMyOrders(filters: MyOrdersFilters) {
  const { data } = await api.get<ApiResponse<Order[]>>('/orders/my', { params: filters })
  return data
}

export async function cancelOrder(id: string) {
  const { data } = await api.patch<ApiResponse<Order>>(`/orders/${id}/cancel`)
  return data
}

export async function fetchCustomerStats() {
  const { data } = await api.get<ApiResponse<CustomerStats>>('/stats/customer')
  return data.data
}
