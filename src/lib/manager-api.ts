import { api } from '@/lib/api'
import type { ApiResponse } from '@/types'
import type { OrderStatus } from '@/types/order'
import type { ManagerProduct, ManagerStats, ProductFormValues, StockFilter, StoreOrder } from '@/types/manager'

export interface ManagerProductFilters {
  q?: string
  stock?: StockFilter
  page?: number
  limit?: number
}

export interface StoreOrderFilters {
  q?: string
  status?: OrderStatus
  page?: number
  limit?: number
}

export async function fetchManagerStats(days: 7 | 30) {
  const { data } = await api.get<ApiResponse<ManagerStats>>('/stats/manager', { params: { days } })
  return data.data
}

export async function fetchMyProducts(filters: ManagerProductFilters) {
  const { data } = await api.get<ApiResponse<ManagerProduct[]>>('/manager/products', { params: filters })
  return data
}

export async function fetchMyProduct(id: string) {
  const { data } = await api.get<ApiResponse<ManagerProduct>>(`/manager/products/${id}`)
  return data.data
}

// The image file (if any) and the fields travel together as multipart/form-data
function toFormData(values: Partial<ProductFormValues>, image: File | null) {
  const form = new FormData()
  for (const [key, value] of Object.entries(values)) {
    if (value === undefined) continue
    form.append(key, typeof value === 'boolean' ? String(value) : value)
  }
  if (image) form.append('image', image)
  return form
}

export async function createProduct(values: ProductFormValues, image: File | null) {
  const { data } = await api.post<ApiResponse<ManagerProduct>>('/manager/products', toFormData(values, image))
  return data
}

export async function updateProduct(id: string, values: Partial<ProductFormValues>, image: File | null) {
  const { data } = await api.patch<ApiResponse<ManagerProduct>>(`/manager/products/${id}`, toFormData(values, image))
  return data
}

export async function deleteProduct(id: string) {
  const { data } = await api.delete<ApiResponse<{ _id: string }>>(`/manager/products/${id}`)
  return data
}

export async function fetchStoreOrders(filters: StoreOrderFilters) {
  const { data } = await api.get<ApiResponse<StoreOrder[]>>('/manager/orders', { params: filters })
  return data
}

export async function updateOrderStatus(id: string, status: OrderStatus, note?: string) {
  const { data } = await api.patch<ApiResponse<StoreOrder>>(`/manager/orders/${id}/status`, { status, note })
  return data
}
