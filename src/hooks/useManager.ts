import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { getErrorMessage } from '@/lib/errors'
import {
  deleteProduct,
  fetchManagerStats,
  fetchMyProduct,
  fetchMyProducts,
  fetchStoreOrders,
  updateOrderStatus,
  type ManagerProductFilters,
  type StoreOrderFilters,
} from '@/lib/manager-api'
import type { OrderStatus } from '@/types/order'

export const useManagerStats = (days: 7 | 30) =>
  useQuery({ queryKey: ['manager-stats', days], queryFn: () => fetchManagerStats(days), placeholderData: keepPreviousData })

export const useMyProducts = (filters: ManagerProductFilters) =>
  useQuery({ queryKey: ['manager-products', filters], queryFn: () => fetchMyProducts(filters), placeholderData: keepPreviousData })

export const useMyProduct = (id?: string) =>
  useQuery({ queryKey: ['manager-product', id], queryFn: () => fetchMyProduct(id!), enabled: Boolean(id), retry: false })

export const useStoreOrders = (filters: StoreOrderFilters) =>
  useQuery({ queryKey: ['manager-orders', filters], queryFn: () => fetchStoreOrders(filters), placeholderData: keepPreviousData })

// After any change the lists, stats and the public shop are refreshed
export function useRefreshManager() {
  const queryClient = useQueryClient()
  return () => {
    for (const key of ['manager-products', 'manager-product', 'manager-stats', 'manager-orders', 'products', 'product', 'categories']) {
      queryClient.invalidateQueries({ queryKey: [key] })
    }
  }
}

export function useDeleteProduct() {
  const refresh = useRefreshManager()
  return useMutation({
    mutationFn: deleteProduct,
    onSuccess: (res) => {
      toast.success(res.message)
      refresh()
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  })
}

export function useUpdateOrderStatus() {
  const refresh = useRefreshManager()
  return useMutation({
    mutationFn: ({ id, status, note }: { id: string; status: OrderStatus; note?: string }) => updateOrderStatus(id, status, note),
    onSuccess: (res) => {
      toast.success(res.message)
      refresh()
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  })
}
