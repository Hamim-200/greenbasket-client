import { useState } from 'react'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router'
import { CircleCheck, ClipboardList, Loader2, Store } from 'lucide-react'
import { OrderDetailsDialog } from '@/components/order/OrderDetailsDialog'
import { OrderStatusBadge, PaymentBadge } from '@/components/order/OrderStatusBadge'
import { PageHeader } from '@/components/dashboard/PageHeader'
import { ProductImage } from '@/components/product/ProductImage'
import { EmptyState } from '@/components/shared/EmptyState'
import { ShopPagination } from '@/components/shop/ShopPagination'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useCancelOrder, useMyOrders } from '@/hooks/useOrders'
import { formatDate, formatPrice, plural } from '@/lib/format'
import type { CheckoutResult, Order, OrderStatus } from '@/types/order'

const FILTERS: { label: string; value: OrderStatus | 'all' }[] = [
  { label: 'All', value: 'all' },
  { label: 'Pending', value: 'Pending' },
  { label: 'Confirmed', value: 'Confirmed' },
  { label: 'On the way', value: 'Out for Delivery' },
  { label: 'Delivered', value: 'Delivered' },
  { label: 'Cancelled', value: 'Cancelled' },
]
const CANCELLABLE: OrderStatus[] = ['Pending', 'Confirmed']

export function MyOrders() {
  const location = useLocation()
  const navigate = useNavigate()
  const [params, setParams] = useSearchParams()
  const status = (params.get('status') as OrderStatus | null) ?? undefined
  const page = Number(params.get('page')) || 1
  const { data, isLoading, isFetching } = useMyOrders({ status, page, limit: 8 })
  const cancel = useCancelOrder()
  const [viewing, setViewing] = useState<Order | null>(null)
  const [cancelling, setCancelling] = useState<Order | null>(null)

  // Set by the checkout page right after a successful order
  const placed = (location.state as { placed?: CheckoutResult } | null)?.placed

  const setFilter = (value: string) => {
    const next = new URLSearchParams()
    if (value !== 'all') next.set('status', value)
    setParams(next)
  }

  const orders = data?.data ?? []

  return (
    <>
      <PageHeader title="My orders" description="Track your orders and cancel them while they are still pending or confirmed." />

      {placed && (
        <Alert className="mb-6 border-success/40 bg-success/5">
          <CircleCheck className="text-success" />
          <AlertTitle>Thank you, your order is placed</AlertTitle>
          <AlertDescription>
            {placed.orders.length > 1
              ? `We split it into ${placed.orders.length} orders, one per store: ${placed.orders.map((o) => o.orderNumber).join(', ')}.`
              : `Order number ${placed.orders[0]?.orderNumber}.`}{' '}
            Total {formatPrice(placed.total)}, paid in cash on delivery.
            <button className="ml-1 underline" onClick={() => navigate(location.pathname, { replace: true, state: null })}>
              Dismiss
            </button>
          </AlertDescription>
        </Alert>
      )}

      <Tabs value={status ?? 'all'} onValueChange={setFilter} className="mb-5">
        <TabsList className="h-auto flex-wrap">
          {FILTERS.map((f) => (
            <TabsTrigger key={f.value} value={f.value}>
              {f.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      {isLoading ? (
        <div className="space-y-4">
          {Array.from({ length: 3 }, (_, i) => (
            <Skeleton key={i} className="h-36 w-full rounded-xl" />
          ))}
        </div>
      ) : orders.length === 0 ? (
        <EmptyState
          icon={ClipboardList}
          title={status ? `No ${status.toLowerCase()} orders` : 'No orders yet'}
          description={status ? 'Try another filter.' : 'When you place an order it shows up here.'}
          action={
            <Button asChild>
              <Link to="/shop">Shop groceries</Link>
            </Button>
          }
        />
      ) : (
        <div className={isFetching ? 'space-y-4 opacity-70 transition-opacity' : 'space-y-4'}>
          {orders.map((order) => (
            <Card key={order._id} className="gap-0 py-0 shadow-none">
              <CardContent className="p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-medium">{order.orderNumber}</p>
                    <p className="text-sm text-muted-foreground">
                      <Store className="mr-1 inline size-3.5" />
                      {order.store?.name}, {formatDate(order.createdAt)}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <OrderStatusBadge status={order.orderStatus} />
                    <PaymentBadge method={order.paymentMethod} status={order.paymentStatus} />
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-2">
                  {order.items.slice(0, 5).map((item) => (
                    <span key={item.product} title={item.name} className="flex size-11 items-center justify-center rounded-md bg-muted/60 p-1.5">
                      <ProductImage src={item.image} alt={item.name} className="size-full" />
                    </span>
                  ))}
                  {order.items.length > 5 && <span className="text-sm text-muted-foreground">+{order.items.length - 5}</span>}
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t pt-4">
                  <p className="text-sm">
                    <span className="text-muted-foreground">{plural(order.items.reduce((n, i) => n + i.quantity, 0), 'item')}, total</span>{' '}
                    <span className="font-semibold">{formatPrice(order.total)}</span>
                  </p>
                  <div className="flex gap-2">
                    {CANCELLABLE.includes(order.orderStatus) && (
                      <Button variant="outline" size="sm" onClick={() => setCancelling(order)}>
                        Cancel order
                      </Button>
                    )}
                    <Button size="sm" variant="secondary" onClick={() => setViewing(order)}>
                      View details
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
          {data?.meta && data.meta.totalPages > 1 && (
            <ShopPagination page={page} totalPages={data.meta.totalPages} onPage={(p) => {
              const next = new URLSearchParams(params)
              next.set('page', String(p))
              setParams(next)
            }} />
          )}
        </div>
      )}

      <OrderDetailsDialog order={viewing} onOpenChange={(open) => !open && setViewing(null)} />

      <AlertDialog open={Boolean(cancelling)} onOpenChange={(open) => !open && setCancelling(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Cancel order {cancelling?.orderNumber}?</AlertDialogTitle>
            <AlertDialogDescription>
              The store will not prepare it, and the items go back on the shelf. This cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep order</AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-white hover:bg-destructive/90"
              disabled={cancel.isPending}
              onClick={(e) => {
                e.preventDefault()
                if (!cancelling) return
                cancel.mutate(cancelling._id, { onSettled: () => setCancelling(null) })
              }}
            >
              {cancel.isPending && <Loader2 className="animate-spin" />}
              Cancel order
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
