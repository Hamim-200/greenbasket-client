import { useState } from 'react'
import { useSearchParams } from 'react-router'
import { Loader2, Search, Users } from 'lucide-react'
import { PageHeader } from '@/components/dashboard/PageHeader'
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
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Skeleton } from '@/components/ui/skeleton'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useManagers, useSetManagerStatus } from '@/hooks/useAdmin'
import { useDebouncedValue } from '@/hooks/useDebouncedValue'
import { formatDate, getInitials } from '@/lib/format'
import { cn } from '@/lib/utils'
import type { UserStatus } from '@/types'
import type { AdminManager } from '@/types/admin'

const STATUS_STYLE: Record<UserStatus, string> = {
  active: 'bg-success/15 text-success',
  pending: 'bg-warning/15 text-warning',
  inactive: 'bg-destructive/10 text-destructive',
}

export function ManageManagers() {
  const [params, setParams] = useSearchParams()
  const status = (params.get('status') as UserStatus | null) ?? undefined
  const page = Number(params.get('page')) || 1
  const [search, setSearch] = useState('')
  const q = useDebouncedValue(search.trim(), 400)
  const { data, isLoading, isFetching } = useManagers({ status, q: q || undefined, page })
  const setStatus = useSetManagerStatus()
  const [deactivating, setDeactivating] = useState<AdminManager | null>(null)
  const counts = data?.meta.counts ?? {}

  const tabs: { label: string; value: UserStatus | 'all' }[] = [
    { label: 'All', value: 'all' },
    { label: `Pending (${counts.pending ?? 0})`, value: 'pending' },
    { label: `Active (${counts.active ?? 0})`, value: 'active' },
    { label: `Inactive (${counts.inactive ?? 0})`, value: 'inactive' },
  ]

  const managers = data?.data ?? []
  const busyId = setStatus.isPending ? setStatus.variables?.id : null

  return (
    <>
      <PageHeader title="Store managers" description="Approve new managers and deactivate stores that break the rules." />

      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <Tabs value={status ?? 'all'} onValueChange={(v) => setParams(v === 'all' ? {} : { status: v }, { replace: true })}>
          <TabsList className="h-auto flex-wrap">
            {tabs.map((t) => (
              <TabsTrigger key={t.value} value={t.value}>{t.label}</TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
        <div className="relative w-full sm:w-64">
          <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Name, email or store" aria-label="Search managers" className="pl-9" />
        </div>
      </div>

      <Card className="gap-0 py-0 shadow-none">
        <CardContent className="p-0">
          {isLoading ? (
            <div className="space-y-2 p-5">{Array.from({ length: 4 }, (_, i) => <Skeleton key={i} className="h-14 w-full" />)}</div>
          ) : managers.length === 0 ? (
            <EmptyState icon={Users} title="No store managers here" description={q || status ? 'Try another filter or search.' : 'Managers appear here when they register.'} className="border-0" />
          ) : (
            <Table className={cn(isFetching && 'opacity-70')}>
              <TableHeader>
                <TableRow>
                  <TableHead className="pl-5">Manager</TableHead>
                  <TableHead className="hidden sm:table-cell">Store</TableHead>
                  <TableHead className="hidden lg:table-cell">Joined</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="pr-5 text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {managers.map((m) => (
                  <TableRow key={m._id}>
                    <TableCell className="pl-5">
                      <div className="flex items-center gap-3">
                        <Avatar className="hidden size-9 sm:flex">
                          <AvatarImage src={m.image || undefined} alt={m.name} />
                          <AvatarFallback className="text-xs">{getInitials(m.name)}</AvatarFallback>
                        </Avatar>
                        <div className="max-w-36 min-w-0 sm:max-w-none">
                          <p className="line-clamp-1 font-medium">{m.name}</p>
                          <p className="line-clamp-1 text-xs text-muted-foreground">{m.email}</p>
                          <p className="line-clamp-1 text-xs text-muted-foreground sm:hidden">{m.store?.name}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">
                      {m.store ? (
                        <>
                          <p className="line-clamp-1">{m.store.name}</p>
                          <p className="line-clamp-1 text-xs text-muted-foreground">
                            {m.store.productCount} products, {m.store.isActive ? 'visible in shop' : 'hidden from shop'}
                          </p>
                        </>
                      ) : (
                        <span className="text-muted-foreground">No store</span>
                      )}
                    </TableCell>
                    <TableCell className="hidden text-muted-foreground lg:table-cell">{formatDate(m.createdAt, false)}</TableCell>
                    <TableCell>
                      <Badge className={cn('rounded-md border-0 capitalize', STATUS_STYLE[m.status])}>{m.status}</Badge>
                    </TableCell>
                    <TableCell className="pr-5 text-right">
                      {m.status === 'active' ? (
                        <Button size="sm" variant="outline" disabled={busyId === m._id} onClick={() => setDeactivating(m)}>
                          Deactivate
                        </Button>
                      ) : (
                        <Button size="sm" disabled={busyId === m._id} onClick={() => setStatus.mutate({ id: m._id, status: 'active' })}>
                          {busyId === m._id && <Loader2 className="animate-spin" />}
                          {m.status === 'pending' ? 'Approve' : 'Activate'}
                        </Button>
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

      <AlertDialog open={Boolean(deactivating)} onOpenChange={(open) => !open && setDeactivating(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Deactivate {deactivating?.name}?</AlertDialogTitle>
            <AlertDialogDescription>
              They are logged out and cannot log in. {deactivating?.store?.name ?? 'Their store'} and its products disappear from the shop. You can activate them again later.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep active</AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-white hover:bg-destructive/90"
              onClick={() => deactivating && setStatus.mutate({ id: deactivating._id, status: 'inactive' })}
            >
              Deactivate
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
