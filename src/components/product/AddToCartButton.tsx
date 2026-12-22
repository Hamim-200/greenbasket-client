import { useLocation, useNavigate } from 'react-router'
import { ShoppingCart } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/hooks/useAuth'
import { cn } from '@/lib/utils'
import type { Product } from '@/types/catalog'

interface AddToCartButtonProps {
  product: Pick<Product, '_id' | 'name' | 'stock'>
  quantity?: number
  size?: 'sm' | 'default' | 'lg'
  className?: string
  // Short label ("Add") for small cards
  compact?: boolean
}

// Visitors go to Login (and come back). Managers and admins don't shop, so
// they don't see the button. The real cart call is added in the cart batch.
export function AddToCartButton({ product, quantity = 1, size = 'sm', className, compact }: AddToCartButtonProps) {
  const { user } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  if (user && user.role !== 'customer') return null

  const soldOut = product.stock <= 0

  const handleClick = () => {
    if (!user) {
      toast.info('Please log in to add items to your cart')
      navigate('/login', { state: { from: location } })
      return
    }
    // TODO (cart batch): POST /api/cart/items { productId, quantity }
    toast.success(`${quantity} × ${product.name} added to cart`, { description: 'The cart page arrives in the cart batch.' })
  }

  return (
    <Button size={size} disabled={soldOut} onClick={handleClick} className={cn(className)} aria-label={`Add ${product.name} to cart`}>
      <ShoppingCart />
      {soldOut ? 'Sold out' : compact ? 'Add' : 'Add to Cart'}
    </Button>
  )
}
