import { Link } from 'react-router'
import { AddToCartButton } from '@/components/product/AddToCartButton'
import { ProductImage } from '@/components/product/ProductImage'
import { formatPrice } from '@/lib/format'
import type { ChatProduct } from '@/types/ai'

// Small product row inside the chat: photo, name, price, store, actions
export function ChatProductCard({ product, onOpen }: { product: ChatProduct; onOpen: () => void }) {
  const soldOut = product.stock <= 0
  return (
    <div className="flex gap-3 rounded-lg border bg-background p-2">
      <div className="size-14 shrink-0 rounded-md bg-muted/60 p-1">
        <ProductImage src={product.image} alt={product.name} className="size-full" />
      </div>
      <div className="min-w-0 flex-1">
        <Link to={`/products/${product._id}`} onClick={onOpen} className="line-clamp-1 text-sm font-medium hover:underline">
          {product.name}
        </Link>
        <p className="text-xs text-muted-foreground">
          <span className="font-semibold text-foreground">{formatPrice(product.finalPrice)}</span>
          {product.discountPercent > 0 && <span className="ml-1 line-through">{formatPrice(product.price)}</span>} / {product.unit}
          {soldOut && <span className="ml-1 text-destructive">· Sold out</span>}
        </p>
        <p className="line-clamp-1 text-xs text-muted-foreground">{product.store?.name}</p>
      </div>
      <AddToCartButton product={product} size="sm" className="h-8 self-center px-2.5 text-xs" />
    </div>
  )
}
