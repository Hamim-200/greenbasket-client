import { useCart } from '@/hooks/useCart'

/** Number of items in the customer's cart, shown on the navbar badge. */
export function useCartCount(): number {
  const { data } = useCart()
  return data?.summary.itemCount ?? 0
}
