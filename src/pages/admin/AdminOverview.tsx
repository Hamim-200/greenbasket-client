import { useState } from 'react'
import { Link } from 'react-router'
import { Boxes, ClipboardList, CircleCheck, Hourglass, Store, UserCheck, Users, Wallet, Warehouse } from 'lucide-react'
import { OrdersByStatus } from '@/components/admin/OrdersByStatus'
import { PageHeader } from '@/components/dashboard/PageHeader'
import { StatCard } from '@/components/dashboard/StatCard'
import { SalesChart } from '@/components/manager/SalesChart'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useAdminStats } from '@/hooks/useAdmin'
import { formatPrice, plural } from '@/lib/format'

export function AdminOverview() {
  const [days, setDays] = useState<7 | 30>(7)
  const { data: s, isLoading } = useAdminStats(days)
  const n = (v?: number) => v ?? 0
  const periodSales = s?.salesSeries.reduce((sum, d) => sum + d.sales, 0) ?? 0

  return (
    <>
      <PageHeader title="Platform overview" description="Every store, customer and order on GreenBasket." />

      {s && s.pendingManagers > 0 && (
        <Alert className="mb-6 border-warning/40 bg-warning/5">
          <Hourglass className="text-warning" />
          <AlertTitle>{plural(s.pendingManagers, 'store manager')} waiting for approval</AlertTitle>
          <AlertDescription className="flex flex-wrap items-center gap-3">
            Their stores stay hidden from the shop until you activate them.
            <Button size="sm" variant="outline" asChild>
              <Link to="/dashboard/managers?status=pending">Review now</Link>
            </Button>
          </AlertDescription>
        </Alert>
      )}

      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
        <StatCard label="Customers" value={n(s?.totalCustomers)} icon={Users} loading={isLoading} />
        <StatCard label="Store managers" value={n(s?.totalManagers)} icon={UserCheck} loading={isLoading} hint={`${n(s?.pendingManagers)} waiting for approval`} />
        <StatCard label="Total stores" value={n(s?.totalStores)} icon={Warehouse} loading={isLoading} hint="Active and hidden" />
        <StatCard label="Active stores" value={n(s?.activeStores)} icon={Store} loading={isLoading} hint="Visible in the shop" />
        <StatCard label="Products" value={n(s?.totalProducts)} icon={Boxes} loading={isLoading} />
        <StatCard label="Total orders" value={n(s?.totalOrders)} icon={ClipboardList} loading={isLoading} />
        <StatCard label="Pending orders" value={n(s?.pendingOrders)} icon={Hourglass} loading={isLoading} />
        <StatCard label="Delivered orders" value={n(s?.deliveredOrders)} icon={CircleCheck} loading={isLoading} />
        <StatCard label="Revenue" value={formatPrice(n(s?.totalRevenue))} icon={Wallet} loading={isLoading} hint={`Paid orders, ${plural(n(s?.successfulPayments), 'card payment')}`} />
      </div>

      <div className="mt-6 grid items-start gap-6 lg:grid-cols-[1fr_360px]">
        <Card className="gap-0 shadow-none">
          <CardHeader className="flex flex-row flex-wrap items-start justify-between gap-3 pb-2">
            <div>
              <CardTitle className="text-lg">Order value per day</CardTitle>
              <p className="mt-1 text-sm text-muted-foreground">
                {formatPrice(periodSales)} in the last {days} days across all stores, cancelled orders not counted
              </p>
            </div>
            <Tabs value={String(days)} onValueChange={(v) => setDays(Number(v) as 7 | 30)}>
              <TabsList>
                <TabsTrigger value="7">7 days</TabsTrigger>
                <TabsTrigger value="30">30 days</TabsTrigger>
              </TabsList>
            </Tabs>
          </CardHeader>
          <CardContent>{s ? <SalesChart data={s.salesSeries} days={days} /> : <Skeleton className="h-64 w-full" />}</CardContent>
        </Card>

        <Card className="gap-0 shadow-none">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg">Orders by status</CardTitle>
          </CardHeader>
          <CardContent>{s ? <OrdersByStatus data={s.ordersByStatus} /> : <Skeleton className="h-56 w-full" />}</CardContent>
        </Card>
      </div>

      <Card className="mt-6 gap-0 shadow-none">
        <CardHeader className="pb-2">
          <CardTitle className="text-lg">Top stores by order value</CardTitle>
        </CardHeader>
        <CardContent>
          {!s ? (
            <Skeleton className="h-32 w-full" />
          ) : s.topStores.length === 0 ? (
            <p className="py-6 text-sm text-muted-foreground">No orders yet.</p>
          ) : (
            <ol className="divide-y">
              {s.topStores.map((store, i) => (
                <li key={store.name} className="flex items-center justify-between gap-3 py-3 text-sm">
                  <span className="flex items-center gap-3">
                    <span className="w-5 text-muted-foreground tabular-nums">{i + 1}</span>
                    <span className="font-medium">{store.name}</span>
                  </span>
                  <span className="text-right">
                    <span className="font-medium tabular-nums">{formatPrice(store.sales)}</span>
                    <span className="ml-2 text-muted-foreground">{plural(store.orders, 'order')}</span>
                  </span>
                </li>
              ))}
            </ol>
          )}
        </CardContent>
      </Card>
    </>
  )
}
