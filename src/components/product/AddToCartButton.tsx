import { useLocation, useNavigate } from 'react-router'
import { Loader2, ShoppingCart } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/hooks/useAuth'
import { useAddToCart } from '@/hooks/useCart'
import { cn } from '@/lib/utils'
import type { Product } from '@/types/catalog'

interface AddToCartButtonProps {
  product: Pick<Product, '_id' | 'name' | 'stock'>
  quantity?: number
  size?: 'sm' | 'default' | 'lg'
  className?: string
}

// Visitors go to Login (and come back). Managers and admins don't shop, so
// they don't see the button. Customers add to their cart on the server.
export function AddToCartButton({ product, quantity = 1, size = 'sm', className }: AddToCartButtonProps) {
  const { user } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const addToCart = useAddToCart()

  if (user && user.role !== 'customer') return null

  const soldOut = product.stock <= 0

  const handleClick = () => {
    if (!user) {
      toast.info('Please log in to add items to your cart')
      navigate('/login', { state: { from: location } })
      return
    }
    addToCart.mutate({ productId: product._id, quantity })
  }

  return (
    <Button size={size} disabled={soldOut || addToCart.isPending} onClick={handleClick} className={cn(className)}>
      {addToCart.isPending ? <Loader2 className="animate-spin" /> : <ShoppingCart />}
      {soldOut ? 'Sold out' : 'Add to Cart'}
    </Button>
  )
}
