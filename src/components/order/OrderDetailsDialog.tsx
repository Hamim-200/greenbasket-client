import { MapPin, Phone, Store } from 'lucide-react'
import { OrderStatusBadge, PaymentBadge } from '@/components/order/OrderStatusBadge'
import { ProductImage } from '@/components/product/ProductImage'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Separator } from '@/components/ui/separator'
import { formatDate, formatPrice } from '@/lib/format'
import type { Order } from '@/types/order'

interface OrderDetailsDialogProps {
  order: Order | null
  onOpenChange: (open: boolean) => void
}

// Full order: items, delivery address, totals and the status timeline
export function OrderDetailsDialog({ order, onOpenChange }: OrderDetailsDialogProps) {
  return (
    <Dialog open={Boolean(order)} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90svh] overflow-y-auto sm:max-w-xl">
        {order && (
          <>
            <DialogHeader>
              <DialogTitle>Order {order.orderNumber}</DialogTitle>
              <DialogDescription>Placed {formatDate(order.createdAt)}</DialogDescription>
            </DialogHeader>

            <div className="flex flex-wrap gap-2">
              <OrderStatusBadge status={order.orderStatus} />
              <PaymentBadge method={order.paymentMethod} status={order.paymentStatus} />
            </div>

            <div className="divide-y">
              {order.items.map((item) => (
                <div key={item.product} className="flex items-center gap-3 py-3">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-md bg-muted/60 p-1.5">
                    <ProductImage src={item.image} alt={item.name} className="size-full" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-1 text-sm font-medium">{item.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {item.quantity} × {formatPrice(item.finalPrice)} / {item.unit}
                    </p>
                  </div>
                  <p className="text-sm font-medium tabular-nums">{formatPrice(item.lineTotal)}</p>
                </div>
              ))}
            </div>

            <div className="space-y-1.5 rounded-lg bg-muted/50 p-4 text-sm">
              <div className="flex justify-between"><span className="text-muted-foreground">Items</span><span>{formatPrice(order.subtotal)}</span></div>
              {order.discount > 0 && (
                <div className="flex justify-between text-success"><span>Discount</span><span>-{formatPrice(order.discount)}</span></div>
              )}
              <div className="flex justify-between"><span className="text-muted-foreground">Delivery</span><span>{order.deliveryCharge ? formatPrice(order.deliveryCharge) : 'Free'}</span></div>
              <Separator className="my-2" />
              <div className="flex justify-between font-semibold"><span>Total</span><span>{formatPrice(order.total)}</span></div>
            </div>

            <div className="grid gap-4 text-sm sm:grid-cols-2">
              <div>
                <p className="mb-1 font-medium">Delivery to</p>
                <p>{order.delivery.name}</p>
                <p className="flex items-center gap-1.5 text-muted-foreground"><Phone className="size-3.5" />{order.delivery.phone}</p>
                <p className="flex items-start gap-1.5 text-muted-foreground"><MapPin className="mt-0.5 size-3.5 shrink-0" />{order.delivery.address}</p>
                {order.delivery.note && <p className="mt-1 text-muted-foreground">Note: {order.delivery.note}</p>}
              </div>
              <div>
                <p className="mb-1 font-medium">Sold by</p>
                <p className="flex items-center gap-1.5"><Store className="size-3.5" />{order.store?.name}</p>
                {order.store?.phone && <p className="flex items-center gap-1.5 text-muted-foreground"><Phone className="size-3.5" />{order.store.phone}</p>}
              </div>
            </div>

            <div>
              <p className="mb-2 text-sm font-medium">Status history</p>
              <ol className="space-y-2 border-l pl-4">
                {order.statusHistory.map((entry, i) => (
                  <li key={i} className="relative text-sm">
                    <span className="absolute top-1.5 -left-[21px] size-2.5 rounded-full border-2 border-background bg-primary" />
                    <span className="font-medium">{entry.status}</span>
                    <span className="ml-2 text-xs text-muted-foreground">{formatDate(entry.at)}</span>
                    {entry.note && <p className="text-xs text-muted-foreground">{entry.note}</p>}
                  </li>
                ))}
              </ol>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}
