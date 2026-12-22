// Shapes returned by the public catalog API (GET /api/products, /categories, /stores)

export interface CategoryRef {
  _id: string
  name: string
  slug: string
  icon?: string
}

export interface StoreRef {
  _id: string
  name: string
  slug: string
  address: string
  logo?: string
  phone?: string
}

export interface Product {
  _id: string
  name: string
  description: string
  image: string
  category: CategoryRef
  store: StoreRef
  unit: string
  price: number
  discountPrice: number | null
  finalPrice: number
  discountPercent: number
  stock: number
  isFeatured: boolean
  inStock: boolean
  lowStock: boolean
  createdAt: string
}

export interface Category extends CategoryRef {
  description: string
  productCount: number
}

export interface Store extends StoreRef {
  description: string
  productCount: number
}

export type ProductSort = 'newest' | 'price-asc' | 'price-desc' | 'discount' | 'name'

export interface ProductFilters {
  q?: string
  category?: string
  store?: string
  minPrice?: number
  maxPrice?: number
  onSale?: boolean
  inStock?: boolean
  sort?: ProductSort
  page?: number
  limit?: number
}
