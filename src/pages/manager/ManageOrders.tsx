import { useState } from 'react'
import { useSearchParams } from 'react-router'
import { ClipboardList, Search } from 'lucide-react'
import { PageHeader } from '@/components/dashboard/PageHeader'
import { OrderDetailsDialog } from '@/components/order/OrderDetailsDialog'
import { OrderStatusBadge, PaymentBadge } from '@/components/order/OrderStatusBadge'
import { EmptyState } from '@/components/shared/EmptyState'
import { ShopPagination } from '@/components/shop/ShopPagination'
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
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Skeleton } from '@/components/ui/skeleton'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useDebouncedValue } from '@/hooks/useDebouncedValue'
import { useStoreOrders, useUpdateOrderStatus } from '@/hooks/useManager'
import { formatDate, formatPrice, plural } from '@/lib/format'
import { cn } from '@/lib/utils'
import type { StoreOrder } from '@/types/manager'
import type { Order, OrderStatus } from '@/types/order'

const FILTERS: { label: string; value: OrderStatus | 'all' }[] = [
  { label: 'All', value: 'all' },
  { label: 'Pending', value: 'Pending' },
  { label: 'Confirmed', value: 'Confirmed' },
  { label: 'Processing', value: 'Processing' },
  { label: 'Ready', value: 'Ready for Delivery' },
  { label: 'Out for delivery', value: 'Out for Delivery' },
  { label: 'Delivered', value: 'Delivered' },
  { label: 'Cancelled', value: 'Cancelled' },
]

export function ManageOrders() {
  const [params, setParams] = useSearchParams()
  const status = (params.get('status') as OrderStatus | null) ?? undefined
  const page = Number(params.get('page')) || 1
  const [search, setSearch] = useState('')
  const q = useDebouncedValue(search.trim(), 400)
  const { data, isLoading, isFetching } = useStoreOrders({ status, q: q || undefined, page, limit: 10 })
  const updateStatus = useUpdateOrderStatus()
  const [viewing, setViewing] = useState<StoreOrder | null>(null)
  const [cancelling, setCancelling] = useState<StoreOrder | null>(null)

  const setFilter = (value: string) => {
    const next = new URLSearchParams()
    if (value !== 'all') next.set('status', value)
    setParams(next, { replace: true })
  }

  const change = (order: StoreOrder, next: OrderStatus) => {
    if (next === 'Cancelled') return setCancelling(order)
    updateStatus.mutate({ id: order._id, status: next })
  }

  const orders = data?.data ?? []

  return (
    <>
      <PageHeader title="Manage orders" description="Move each order forward as you prepare and deliver it." />

      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <Tabs value={status ?? 'all'} onValueChange={setFilter}>
          <TabsList className="h-auto flex-wrap">
            {FILTERS.map((f) => (
              <TabsTrigger key={f.value} value={f.value}>{f.label}</TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
        <div className="relative w-full sm:w-64">
          <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Order number, name or phone" aria-label="Search orders" className="pl-9" />
        </div>
      </div>

      <Card className="gap-0 py-0 shadow-none">
        <CardContent className="p-0">
          {isLoading ? (
            <div className="space-y-2 p-5">
              {Array.from({ length: 5 }, (_, i) => <Skeleton key={i} className="h-12 w-full" />)}
            </div>
          ) : orders.length === 0 ? (
            <EmptyState
              icon={ClipboardList}
              title={status || q ? 'No orders match' : 'No orders yet'}
              description={status || q ? 'Try another filter or search.' : 'New orders from customers appear here.'}
              className="border-0"
            />
          ) : (
            <Table className={cn(isFetching && 'opacity-70')}>
              <TableHeader>
                <TableRow>
                  <TableHead className="pl-5">Order</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead className="hidden xl:table-cell">Date</TableHead>
                  <TableHead className="text-right">Total</TableHead>
                  <TableHead className="hidden md:table-cell">Payment</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="pr-5 text-right">Update</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {orders.map((o) => (
                  <TableRow key={o._id}>
                    <TableCell className="pl-5">
                      <button className="font-medium hover:text-primary hover:underline" onClick={() => setViewing(o)}>
                        {o.orderNumber}
                      </button>
                      <p className="text-xs text-muted-foreground">
                        {plural(o.items.reduce((n, i) => n + i.quantity, 0), 'item')}
                        <span className="xl:hidden">, {formatDate(o.createdAt, false)}</span>
                      </p>
                    </TableCell>
                    <TableCell>
                      <p className="line-clamp-1">{o.customer?.name ?? o.delivery.name}</p>
                      <p className="text-xs text-muted-foreground">{o.delivery.phone}</p>
                    </TableCell>
                    <TableCell className="hidden text-muted-foreground xl:table-cell">{formatDate(o.createdAt)}</TableCell>
                    <TableCell className="text-right tabular-nums">{formatPrice(o.total)}</TableCell>
                    <TableCell className="hidden md:table-cell"><PaymentBadge method={o.paymentMethod} status={o.paymentStatus} /></TableCell>
                    <TableCell><OrderStatusBadge status={o.orderStatus} /></TableCell>
                    <TableCell className="pr-5 text-right">
                      {o.nextStatuses.length ? (
                        <Select value="" onValueChange={(v) => change(o, v as OrderStatus)} disabled={updateStatus.isPending}>
                          <SelectTrigger size="sm" className="ml-auto w-36" aria-label={`Update status of ${o.orderNumber}`}>
                            <SelectValue placeholder="Move to..." />
                          </SelectTrigger>
                          <SelectContent align="end">
                            {o.nextStatuses.map((s) => (
                              <SelectItem key={s} value={s} className={s === 'Cancelled' ? 'text-destructive' : undefined}>
                                {s === 'Cancelled' ? 'Cancel order' : s}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      ) : (
                        <span className="text-xs text-muted-foreground">Final</span>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      {data?.meta && data.meta.totalPages > 1 && (
        <div className="mt-5">
          <ShopPagination page={page} totalPages={data.meta.totalPages} onPage={(p) => {
            const next = new URLSearchParams(params)
            next.set('page', String(p))
            setParams(next)
          }} />
        </div>
      )}

      <OrderDetailsDialog order={viewing as unknown as Order | null} onOpenChange={(open) => !open && setViewing(null)} />

      <AlertDialog open={Boolean(cancelling)} onOpenChange={(open) => !open && setCancelling(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Cancel order {cancelling?.orderNumber}?</AlertDialogTitle>
            <AlertDialogDescription>
              The items go back into stock.
              {cancelling?.paymentStatus === 'Paid' && ' The customer paid by card, so the payment is marked Refund pending.'} This cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep order</AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-white hover:bg-destructive/90"
              onClick={() => cancelling && updateStatus.mutate({ id: cancelling._id, status: 'Cancelled' })}
            >
              Cancel order
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
