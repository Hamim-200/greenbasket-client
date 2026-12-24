import { Link } from 'react-router'
import { AlertCircle, Trash2 } from 'lucide-react'
import { QuantityStepper } from '@/components/cart/QuantityStepper'
import { ProductImage } from '@/components/product/ProductImage'
import { Button } from '@/components/ui/button'
import { useRemoveCartItem, useUpdateCartItem } from '@/hooks/useCart'
import { formatPrice } from '@/lib/format'
import type { CartLine } from '@/types/order'

const MAX_QTY = 50

// One product row in the cart: photo, name, price, quantity, line total, remove
export function CartLineItem({ line }: { line: CartLine }) {
  const update = useUpdateCartItem()
  const remove = useRemoveCartItem()
  const { product } = line
  const busy = update.isPending || remove.isPending
  const max = Math.max(1, Math.min(product.stock, MAX_QTY))

  return (
    <div className="flex flex-wrap gap-3 py-4 sm:flex-nowrap sm:gap-4">
      <Link
        to={`/products/${product._id}`}
        className="flex size-16 shrink-0 items-center justify-center rounded-lg bg-muted/60 p-2 sm:size-24"
      >
        <ProductImage src={product.image} alt={product.name} className="size-full" />
      </Link>

      {/* Phones: the controls move to their own full-width row under the photo and name */}
      <div className="contents sm:flex sm:min-w-0 sm:flex-1 sm:items-center sm:justify-between sm:gap-4">
        <div className="min-w-0 flex-1">
          <Link to={`/products/${product._id}`} className="line-clamp-2 font-medium sm:line-clamp-1 hover:text-primary">
            {product.name}
          </Link>
          <p className="text-sm text-muted-foreground">
            {formatPrice(product.finalPrice)} / {product.unit}
            {product.discountPercent > 0 && (
              <span className="ml-2 text-xs line-through">{formatPrice(product.price)}</span>
            )}
          </p>
          {line.problem && (
            <p className="mt-1 flex items-center gap-1 text-sm text-destructive">
              <AlertCircle className="size-4" /> {line.problem}
            </p>
          )}
        </div>

        <div className="flex w-full items-center gap-3 sm:w-auto sm:gap-4">
          <QuantityStepper
            value={line.quantity}
            max={max}
            disabled={busy || product.stock <= 0}
            onChange={(quantity) => update.mutate({ productId: product._id, quantity })}
          />
          <p className="ml-auto text-right sm:w-20 font-semibold tabular-nums">{formatPrice(line.lineTotal)}</p>
          <Button
            variant="ghost"
            size="icon"
            aria-label={`Remove ${product.name}`}
            disabled={busy}
            onClick={() => remove.mutate(product._id)}
            className="text-muted-foreground hover:text-destructive"
          >
            <Trash2 />
          </Button>
        </div>
      </div>
    </div>
  )
}
