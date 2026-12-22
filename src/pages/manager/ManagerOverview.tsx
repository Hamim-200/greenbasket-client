import { useState } from 'react'
import { Link } from 'react-router'
import { Boxes, CircleAlert, CircleCheck, ClipboardList, Hourglass, PackageCheck, PackageX, Wallet } from 'lucide-react'
import { PageHeader } from '@/components/dashboard/PageHeader'
import { StatCard } from '@/components/dashboard/StatCard'
import { SalesChart } from '@/components/manager/SalesChart'
import { StockBreakdown } from '@/components/manager/StockBreakdown'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useManagerStats } from '@/hooks/useManager'
import { formatPrice } from '@/lib/format'

export function ManagerOverview() {
  const [days, setDays] = useState<7 | 30>(7)
  const { data: stats, isLoading } = useManagerStats(days)
  const n = (v?: number) => v ?? 0
  const periodSales = stats?.salesSeries.reduce((sum, d) => sum + d.sales, 0) ?? 0

  return (
    <>
      <PageHeader
        title={stats?.store.name ?? 'Your store'}
        description="Products, orders and sales of your store."
        action={
          <Button asChild>
            <Link to="/dashboard/add-product">Add product</Link>
          </Button>
        }
      />

      <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        <StatCard label="Total products" value={n(stats?.totalProducts)} icon={Boxes} loading={isLoading} />
        <StatCard label="Available" value={n(stats?.availableProducts)} icon={PackageCheck} loading={isLoading} hint="In stock right now" />
        <StatCard label="Low stock" value={n(stats?.lowStockProducts)} icon={CircleAlert} loading={isLoading} hint="10 or fewer left" />
        <StatCard label="Out of stock" value={n(stats?.outOfStockProducts)} icon={PackageX} loading={isLoading} />
        <StatCard label="Total orders" value={n(stats?.totalOrders)} icon={ClipboardList} loading={isLoading} />
        <StatCard label="Pending orders" value={n(stats?.pendingOrders)} icon={Hourglass} loading={isLoading} hint="Waiting for you to confirm" />
        <StatCard label="Completed orders" value={n(stats?.completedOrders)} icon={CircleCheck} loading={isLoading} hint="Delivered" />
        <StatCard label="Total sales" value={formatPrice(n(stats?.totalSales))} icon={Wallet} loading={isLoading} hint="Paid orders only" />
      </div>

      <div className="mt-6 grid items-start gap-6 lg:grid-cols-[1fr_320px]">
        <Card className="gap-0 shadow-none">
          <CardHeader className="flex flex-row flex-wrap items-start justify-between gap-3 pb-2">
            <div>
              <CardTitle className="text-lg">Order value per day</CardTitle>
              <p className="mt-1 text-sm text-muted-foreground">
                {formatPrice(periodSales)} in the last {days} days, cancelled orders not counted
              </p>
            </div>
            <Tabs value={String(days)} onValueChange={(v) => setDays(Number(v) as 7 | 30)}>
              <TabsList>
                <TabsTrigger value="7">7 days</TabsTrigger>
                <TabsTrigger value="30">30 days</TabsTrigger>
              </TabsList>
            </Tabs>
          </CardHeader>
          <CardContent>{stats ? <SalesChart data={stats.salesSeries} days={days} /> : <Skeleton className="h-64 w-full" />}</CardContent>
        </Card>

        <Card className="gap-0 shadow-none">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg">Stock health</CardTitle>
          </CardHeader>
          <CardContent>
            {stats ? (
              <StockBreakdown
                healthy={stats.availableProducts - stats.lowStockProducts}
                low={stats.lowStockProducts}
                out={stats.outOfStockProducts}
              />
            ) : (
              <Skeleton className="h-32 w-full" />
            )}
          </CardContent>
        </Card>
      </div>
    </>
  )
}
