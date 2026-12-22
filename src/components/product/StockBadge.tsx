import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

// In stock / Only N left / Out of stock
export function StockBadge({ stock, className }: { stock: number; className?: string }) {
  if (stock <= 0) {
    return (
      <Badge variant="outline" className={cn('border-destructive/30 bg-destructive/10 text-destructive', className)}>
        Out of stock
      </Badge>
    )
  }
  if (stock <= 10) {
    return (
      <Badge variant="outline" className={cn('border-warning/40 bg-warning/10 text-warning', className)}>
        Only {stock} left
      </Badge>
    )
  }
  return (
    <Badge variant="outline" className={cn('border-success/30 bg-success/10 text-success', className)}>
      In stock
    </Badge>
  )
}
