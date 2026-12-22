import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { useAuth } from '@/hooks/useAuth'
import { addCartItem, clearCart, fetchCart, removeCartItem, updateCartItem } from '@/lib/cart-api'
import { getErrorMessage } from '@/lib/errors'
import type { ApiResponse } from '@/types'
import type { Cart } from '@/types/order'

export const CART_KEY = ['cart'] as const

// The cart only exists for customers, so the query is off for everyone else
export function useCart() {
  const { user } = useAuth()
  return useQuery({ queryKey: CART_KEY, queryFn: fetchCart, enabled: user?.role === 'customer' })
}

// Each mutation returns the new cart, so we write it straight into the cache
function useCartMutation<V>(fn: (vars: V) => Promise<ApiResponse<Cart>>, { silent = false } = {}) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: fn,
    onSuccess: (res) => {
      queryClient.setQueryData(CART_KEY, res.data)
      if (!silent) toast.success(res.message)
    },
    onError: (error) => {
      toast.error(getErrorMessage(error))
      queryClient.invalidateQueries({ queryKey: CART_KEY })
    },
  })
}

export const useAddToCart = () =>
  useCartMutation(({ productId, quantity }: { productId: string; quantity: number }) => addCartItem(productId, quantity))

export const useUpdateCartItem = () =>
  useCartMutation(({ productId, quantity }: { productId: string; quantity: number }) => updateCartItem(productId, quantity), {
    silent: true,
  })

export const useRemoveCartItem = () => useCartMutation((productId: string) => removeCartItem(productId))

export const useClearCart = () => useCartMutation(() => clearCart())
