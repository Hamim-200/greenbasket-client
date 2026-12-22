import { keepPreviousData, useQuery } from '@tanstack/react-query'
import {
  fetchCategories,
  fetchFeatured,
  fetchOffers,
  fetchProduct,
  fetchProducts,
  fetchStores,
} from '@/lib/catalog-api'
import type { ProductFilters } from '@/types/catalog'

// React Query hooks for the public catalog. Data is cached, so moving
// between pages does not refetch everything.

export const useProducts = (filters: ProductFilters) =>
  useQuery({
    queryKey: ['products', filters],
    queryFn: () => fetchProducts(filters),
    placeholderData: keepPreviousData, // keep old cards visible while the next page loads
  })

export const useFeaturedProducts = (limit = 8) =>
  useQuery({ queryKey: ['products', 'featured', limit], queryFn: () => fetchFeatured(limit) })

export const useOfferProducts = (limit = 8) =>
  useQuery({ queryKey: ['products', 'offers', limit], queryFn: () => fetchOffers(limit) })

export const useProduct = (id: string | undefined) =>
  useQuery({ queryKey: ['product', id], queryFn: () => fetchProduct(id!), enabled: Boolean(id) })

export const useCategories = () =>
  useQuery({ queryKey: ['categories'], queryFn: fetchCategories, staleTime: 5 * 60 * 1000 })

export const useStores = () =>
  useQuery({ queryKey: ['stores'], queryFn: fetchStores, staleTime: 5 * 60 * 1000 })
