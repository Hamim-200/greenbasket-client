import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { CART_KEY } from '@/hooks/useCart'
import { getErrorMessage } from '@/lib/errors'
import { cancelOrder, fetchCheckoutPreview, fetchCustomerStats, fetchMyOrders, placeCheckout, type MyOrdersFilters } from '@/lib/order-api'

export const useCheckoutPreview = () =>
  useQuery({ queryKey: ['checkout-preview'], queryFn: fetchCheckoutPreview, retry: false, refetchOnWindowFocus: false })

export const useMyOrders = (filters: MyOrdersFilters) =>
  useQuery({ queryKey: ['my-orders', filters], queryFn: () => fetchMyOrders(filters), placeholderData: keepPreviousData })

export const useCustomerStats = () => useQuery({ queryKey: ['customer-stats'], queryFn: fetchCustomerStats })

// After an order changes, everything that shows orders, stock or the cart is refreshed
function useRefreshAfterOrder() {
  const queryClient = useQueryClient()
  return () => {
    for (const key of [CART_KEY, ['my-orders'], ['customer-stats'], ['products'], ['product']]) {
      queryClient.invalidateQueries({ queryKey: key })
    }
  }
}

export function usePlaceOrder() {
  const refresh = useRefreshAfterOrder()
  return useMutation({ mutationFn: placeCheckout, onSuccess: refresh })
}

export function useCancelOrder() {
  const refresh = useRefreshAfterOrder()
  return useMutation({
    mutationFn: cancelOrder,
    onSuccess: (res) => {
      toast.success(res.message)
      refresh()
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  })
}
