import { formatPrice } from '@/lib/format'
import { cn } from '@/lib/utils'
import type { Product } from '@/types/catalog'

type PriceTagProps = Pick<Product, 'price' | 'finalPrice' | 'discountPercent' | 'unit'> & {
  size?: 'sm' | 'lg'
  className?: string
}

// "৳120 ৳140 / dozen": final price, crossed-out regular price, unit
export function PriceTag({ price, finalPrice, discountPercent, unit, size = 'sm', className }: PriceTagProps) {
  const onSale = discountPercent > 0
  return (
    <div className={cn('flex flex-wrap items-baseline gap-x-2', className)}>
      <span className={cn('font-heading font-bold text-primary', size === 'lg' ? 'text-3xl' : 'text-lg')}>
        {formatPrice(finalPrice)}
      </span>
      {onSale && (
        <span className={cn('text-muted-foreground line-through', size === 'lg' ? 'text-lg' : 'text-sm')}>
          {formatPrice(price)}
        </span>
      )}
      <span className={cn('text-muted-foreground', size === 'lg' ? 'text-base' : 'text-xs')}>/ {unit}</span>
    </div>
  )
}
