import { api } from '@/lib/api'
import type { ApiResponse } from '@/types'
import type { Category, Product, ProductFilters, Store } from '@/types/catalog'

// Drop empty values so the URL stays clean (?q=&page= is not sent)
function clean(filters: ProductFilters) {
  return Object.fromEntries(
    Object.entries(filters).filter(([, value]) => value !== undefined && value !== '' && value !== false),
  )
}

export async function fetchProducts(filters: ProductFilters) {
  const { data } = await api.get<ApiResponse<Product[]>>('/products', { params: clean(filters) })
  return data
}

export async function fetchFeatured(limit = 8) {
  const { data } = await api.get<ApiResponse<Product[]>>('/products/featured', { params: { limit } })
  return data.data
}

export async function fetchOffers(limit = 8) {
  const { data } = await api.get<ApiResponse<Product[]>>('/products/offers', { params: { limit } })
  return data.data
}

export async function fetchProduct(id: string) {
  const { data } = await api.get<ApiResponse<{ product: Product; related: Product[] }>>(`/products/${id}`)
  return data.data
}

export async function fetchCategories() {
  const { data } = await api.get<ApiResponse<Category[]>>('/categories')
  return data.data
}

export async function fetchStores() {
  const { data } = await api.get<ApiResponse<Store[]>>('/stores')
  return data.data
}
