import { useState } from 'react'
import { useSearchParams } from 'react-router'
import { CircleCheck, CircleX, Hourglass, Receipt, Search, Undo2 } from 'lucide-react'
import { PageHeader } from '@/components/dashboard/PageHeader'
import { StatCard } from '@/components/dashboard/StatCard'
import { EmptyState } from '@/components/shared/EmptyState'
import { ShopPagination } from '@/components/shop/ShopPagination'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Skeleton } from '@/components/ui/skeleton'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useTransactions } from '@/hooks/useAdmin'
import { useDebouncedValue } from '@/hooks/useDebouncedValue'
import { formatDate, formatPrice } from '@/lib/format'
import { cn } from '@/lib/utils'
import type { TransactionStatus } from '@/types/admin'

const STATUS_STYLE: Record<TransactionStatus, string> = {
  Success: 'bg-success/15 text-success',
  Pending: 'bg-warning/15 text-warning',
  Failed: 'bg-destructive/10 text-destructive',
  Cancelled: 'bg-muted text-muted-foreground',
}
const STATUSES: TransactionStatus[] = ['Success', 'Pending', 'Failed', 'Cancelled']

// Card payments made through Stripe (cash on delivery orders have no transaction)
export function Transactions() {
  const [params, setParams] = useSearchParams()
  const status = (params.get('status') as TransactionStatus | null) ?? undefined
  const page = Number(params.get('page')) || 1
  const [search, setSearch] = useState('')
  const q = useDebouncedValue(search.trim(), 400)
  const { data, isLoading, isFetching } = useTransactions({ status, q: q || undefined, page })
  const totals = data?.meta.totals ?? {}
  const list = data?.data ?? []

  return (
    <>
      <PageHeader title="Transactions" description="Every card payment started through Stripe. Cash on delivery orders are not listed here." />

      <div className="mb-6 grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        <StatCard label="Successful" value={formatPrice(totals.Success?.amount ?? 0)} hint={`${totals.Success?.count ?? 0} payments`} icon={CircleCheck} loading={isLoading} />
        <StatCard label="Waiting" value={totals.Pending?.count ?? 0} hint="Customer is on the Stripe page" icon={Hourglass} loading={isLoading} />
        <StatCard label="Failed" value={totals.Failed?.count ?? 0} icon={CircleX} loading={isLoading} />
        <StatCard label="Cancelled or expired" value={totals.Cancelled?.count ?? 0} icon={Undo2} loading={isLoading} />
      </div>

      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <Tabs value={status ?? 'all'} onValueChange={(v) => setParams(v === 'all' ? {} : { status: v }, { replace: true })}>
          <TabsList className="h-auto flex-wrap">
            <TabsTrigger value="all">All</TabsTrigger>
            {STATUSES.map((s) => <TabsTrigger key={s} value={s}>{s}</TabsTrigger>)}
          </TabsList>
        </Tabs>
        <div className="relative w-full sm:w-64">
          <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Payment id or customer" aria-label="Search transactions" className="pl-9" />
        </div>
      </div>

      <Card className="gap-0 py-0 shadow-none">
        <CardContent className="p-0">
          {isLoading ? (
            <div className="space-y-2 p-5">{Array.from({ length: 5 }, (_, i) => <Skeleton key={i} className="h-12 w-full" />)}</div>
          ) : list.length === 0 ? (
            <EmptyState icon={Receipt} title="No transactions" description={q || status ? 'Try another filter or search.' : 'Card payments appear here.'} className="border-0" />
          ) : (
            <Table className={cn(isFetching && 'opacity-70')}>
              <TableHeader>
                <TableRow>
                  <TableHead className="pl-5">Payment</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead className="hidden md:table-cell">Orders</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                  <TableHead className="pr-5">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {list.map((t) => (
                  <TableRow key={t._id}>
                    <TableCell className="pl-5">
                      <p className="font-medium">{t.tranId}</p>
                      <p className="text-xs text-muted-foreground">{formatDate(t.createdAt)}</p>
                    </TableCell>
                    <TableCell>
                      <p className="line-clamp-1">{t.customer?.name ?? 'Deleted user'}</p>
                      <p className="line-clamp-1 text-xs text-muted-foreground">{t.customer?.email}</p>
                    </TableCell>
                    <TableCell className="hidden md:table-cell">
                      {t.orders.map((o) => (
                        <p key={o._id} className="text-xs">
                          {o.orderNumber} <span className="text-muted-foreground">{o.store?.name}</span>
                        </p>
                      ))}
                    </TableCell>
                    <TableCell className="text-right font-medium tabular-nums">{formatPrice(t.amount)}</TableCell>
                    <TableCell className="pr-5">
                      <Badge className={cn('rounded-md border-0', STATUS_STYLE[t.status])}>{t.status}</Badge>
                      {t.failureReason && t.status !== 'Success' && <p className="mt-1 text-xs text-muted-foreground">{t.failureReason}</p>}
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
    </>
  )
}
