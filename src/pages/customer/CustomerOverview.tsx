import { Link } from 'react-router'
import { CircleCheck, CircleX, ClipboardList, Hourglass, ShoppingCart, Truck, Wallet } from 'lucide-react'
import { PageHeader } from '@/components/dashboard/PageHeader'
import { StatCard } from '@/components/dashboard/StatCard'
import { OrderStatusBadge } from '@/components/order/OrderStatusBadge'
import { EmptyState } from '@/components/shared/EmptyState'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { useAuth } from '@/hooks/useAuth'
import { useCart } from '@/hooks/useCart'
import { useCustomerStats } from '@/hooks/useOrders'
import { formatDate, formatPrice, plural } from '@/lib/format'

export function CustomerOverview() {
  const { user } = useAuth()
  const { data: stats, isLoading } = useCustomerStats()
  const { data: cart } = useCart()
  const cartCount = cart?.summary.itemCount ?? 0

  return (
    <>
      <PageHeader
        title={`Hello, ${user?.name.split(' ')[0] ?? 'there'}`}
        description="Your orders and spending at a glance."
        action={
          <Button asChild>
            <Link to="/shop">Shop groceries</Link>
          </Button>
        }
      />

      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 xl:grid-cols-5">
        <StatCard label="Total orders" value={stats?.totalOrders ?? 0} icon={ClipboardList} loading={isLoading} />
        <StatCard label="Pending" value={stats?.pendingOrders ?? 0} icon={Hourglass} loading={isLoading} hint="Waiting for the store to confirm" />
        <StatCard label="On the way" value={stats?.activeOrders ?? 0} icon={Truck} loading={isLoading} hint="Not delivered or cancelled yet" />
        <StatCard label="Delivered" value={stats?.completedOrders ?? 0} icon={CircleCheck} loading={isLoading} />
        <StatCard label="Cancelled" value={stats?.cancelledOrders ?? 0} icon={CircleX} loading={isLoading} />
      </div>

      <div className="mt-6 grid items-start gap-6 grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,1fr)_300px]">
        <Card className="gap-0 shadow-none">
          <CardHeader className="flex flex-row items-center justify-between pb-4">
            <CardTitle className="text-lg">Recent orders</CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link to="/dashboard/orders">View all</Link>
            </Button>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <Skeleton className="h-40 w-full" />
            ) : !stats?.recentOrders.length ? (
              <EmptyState icon={ClipboardList} title="No orders yet" description="Your first order will show up here." className="border-0 py-8" />
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Order</TableHead>
                    <TableHead className="hidden sm:table-cell">Store</TableHead>
                    <TableHead className="hidden md:table-cell">Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Total</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {stats.recentOrders.map((o) => (
                    <TableRow key={o._id}>
                      <TableCell className="font-medium">{o.orderNumber}</TableCell>
                      <TableCell className="hidden sm:table-cell">{o.store?.name}</TableCell>
                      <TableCell className="hidden text-muted-foreground md:table-cell">{formatDate(o.createdAt, false)}</TableCell>
                      <TableCell><OrderStatusBadge status={o.orderStatus} /></TableCell>
                      <TableCell className="text-right tabular-nums">{formatPrice(o.total)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>

        <div className="space-y-4">
          <StatCard label="Spent on delivered orders" value={formatPrice(stats?.totalSpent ?? 0)} icon={Wallet} loading={isLoading} />
          <Card className="gap-0 py-0 shadow-none">
            <CardContent className="p-5">
              <p className="flex items-center gap-2 font-medium"><ShoppingCart className="size-4 text-primary" /> Your cart</p>
              <p className="mt-1 text-sm text-muted-foreground">
                {cartCount ? `${plural(cartCount, 'item')} waiting, ${formatPrice(cart?.summary.total ?? 0)} with delivery.` : 'Your cart is empty.'}
              </p>
              <Button variant="outline" size="sm" className="mt-4 w-full" asChild>
                <Link to={cartCount ? '/dashboard/cart' : '/shop'}>{cartCount ? 'Go to cart' : 'Start shopping'}</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  )
}
