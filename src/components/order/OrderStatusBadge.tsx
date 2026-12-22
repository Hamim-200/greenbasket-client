import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import type { OrderStatus, PaymentMethod, PaymentStatus } from '@/types/order'

const STATUS_STYLE: Record<OrderStatus, string> = {
  Pending: 'bg-warning/15 text-warning',
  Confirmed: 'bg-primary/10 text-primary',
  Processing: 'bg-primary/10 text-primary',
  'Ready for Delivery': 'bg-primary/10 text-primary',
  'Out for Delivery': 'bg-primary/15 text-primary',
  Delivered: 'bg-success/15 text-success',
  Cancelled: 'bg-destructive/10 text-destructive',
}

export function OrderStatusBadge({ status }: { status: OrderStatus }) {
  return <Badge className={cn('rounded-md border-0 font-medium', STATUS_STYLE[status])}>{status}</Badge>
}

export const PAYMENT_LABEL: Record<PaymentMethod, string> = { cod: 'Cash on delivery', online: 'Card (Stripe)' }

export function PaymentBadge({ method, status }: { method: PaymentMethod; status: PaymentStatus }) {
  return (
    <Badge variant="outline" className="rounded-md font-normal">
      {PAYMENT_LABEL[method]}: {status}
    </Badge>
  )
}
