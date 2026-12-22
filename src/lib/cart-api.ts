import { api } from '@/lib/api'
import type { ApiResponse } from '@/types'
import type { Cart } from '@/types/order'

// Every cart call returns the whole, freshly priced cart
export async function fetchCart() {
  const { data } = await api.get<ApiResponse<Cart>>('/cart')
  return data.data
}

export async function addCartItem(productId: string, quantity: number) {
  const { data } = await api.post<ApiResponse<Cart>>('/cart/items', { productId, quantity })
  return data
}

export async function updateCartItem(productId: string, quantity: number) {
  const { data } = await api.patch<ApiResponse<Cart>>(`/cart/items/${productId}`, { quantity })
  return data
}

export async function removeCartItem(productId: string) {
  const { data } = await api.delete<ApiResponse<Cart>>(`/cart/items/${productId}`)
  return data
}

export async function clearCart() {
  const { data } = await api.delete<ApiResponse<Cart>>('/cart')
  return data
}
