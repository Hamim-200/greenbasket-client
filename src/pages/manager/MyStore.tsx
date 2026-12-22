import { useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import { Loader2, PackageOpen, Pencil, Search, Trash2 } from 'lucide-react'
import { PageHeader } from '@/components/dashboard/PageHeader'
import { PriceTag } from '@/components/product/PriceTag'
import { ProductImage } from '@/components/product/ProductImage'
import { StockBadge } from '@/components/product/StockBadge'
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
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Skeleton } from '@/components/ui/skeleton'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useAuth } from '@/hooks/useAuth'
import { useDebouncedValue } from '@/hooks/useDebouncedValue'
import { useDeleteProduct, useMyProducts } from '@/hooks/useManager'
import { LOW_STOCK_LIMIT } from '@/lib/constants'
import { cn } from '@/lib/utils'
import type { ManagerProduct, StockFilter } from '@/types/manager'

const FILTERS: { label: string; value: StockFilter }[] = [
  { label: 'All', value: 'all' },
  { label: 'Available', value: 'available' },
  { label: 'Low stock', value: 'low' },
  { label: 'Out of stock', value: 'out' },
]

export function MyStore() {
  const { user } = useAuth()
  const [params, setParams] = useSearchParams()
  const stock = (params.get('stock') as StockFilter | null) ?? 'all'
  const page = Number(params.get('page')) || 1
  const [search, setSearch] = useState(params.get('q') ?? '')
  const q = useDebouncedValue(search.trim(), 400)
  const { data, isLoading, isFetching } = useMyProducts({ q: q || undefined, stock, page, limit: 10 })
  const remove = useDeleteProduct()
  const [deleting, setDeleting] = useState<ManagerProduct | null>(null)

  const update = (changes: Record<string, string | null>) => {
    const next = new URLSearchParams(params)
    for (const [key, value] of Object.entries(changes)) {
      if (value) next.set(key, value)
      else next.delete(key)
    }
    if (!('page' in changes)) next.delete('page')
    setParams(next, { replace: true })
  }

  const products = data?.data ?? []

  return (
    <>
      <PageHeader
        title="My store"
        description={user?.store ? `${user.store.name}, ${user.store.address}` : 'All products of your store.'}
        action={
          <Button asChild>
            <Link to="/dashboard/add-product">Add product</Link>
          </Button>
        }
      />

      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <Tabs value={stock} onValueChange={(v) => update({ stock: v === 'all' ? null : v })}>
          <TabsList>
            {FILTERS.map((f) => (
              <TabsTrigger key={f.value} value={f.value}>
                {f.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
        <div className="relative w-full sm:w-64">
          <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search your products"
            aria-label="Search your products"
            className="pl-9"
          />
        </div>
      </div>

      <Card className="gap-0 py-0 shadow-none">
        <CardContent className="p-0">
          {isLoading ? (
            <div className="space-y-2 p-5">
              {Array.from({ length: 5 }, (_, i) => (
                <Skeleton key={i} className="h-14 w-full" />
              ))}
            </div>
          ) : products.length === 0 ? (
            <EmptyState
              icon={PackageOpen}
              title={q || stock !== 'all' ? 'No products match' : 'No products yet'}
              description={q || stock !== 'all' ? 'Try another search or filter.' : 'Add your first product so customers can order it.'}
              action={
                <Button asChild>
                  <Link to="/dashboard/add-product">Add product</Link>
                </Button>
              }
              className="border-0"
            />
          ) : (
            <Table className={cn(isFetching && 'opacity-70')}>
              <TableHeader>
                <TableRow>
                  <TableHead className="pl-5">Product</TableHead>
                  <TableHead className="hidden md:table-cell">Category</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Stock</TableHead>
                  <TableHead className="pr-5 text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {products.map((p) => (
                  <TableRow key={p._id} className={cn(p.stock <= LOW_STOCK_LIMIT && 'bg-warning/5', p.stock === 0 && 'bg-destructive/5')}>
                    <TableCell className="pl-5">
                      <div className="flex items-center gap-3">
                        <span className="flex size-11 shrink-0 items-center justify-center rounded-md bg-muted/60 p-1.5">
                          <ProductImage src={p.image} alt={p.name} className="size-full" />
                        </span>
                        <div className="min-w-0">
                          <p className="line-clamp-1 font-medium">{p.name}</p>
                          <p className="text-xs text-muted-foreground">
                            <span className="md:hidden">{p.category?.name}</span>
                            {!p.isActive && <Badge variant="outline" className="ml-2">Hidden</Badge>}
                            {p.isFeatured && <Badge variant="secondary" className="ml-2">Featured</Badge>}
                          </p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="hidden md:table-cell">{p.category?.name}</TableCell>
                    <TableCell>
                      <PriceTag price={p.price} finalPrice={p.finalPrice} discountPercent={p.discountPercent} unit={p.unit} size="sm" />
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col items-start gap-1">
                        <span className="tabular-nums">{p.stock}</span>
                        {p.stock <= LOW_STOCK_LIMIT && <StockBadge stock={p.stock} />}
                      </div>
                    </TableCell>
                    <TableCell className="pr-5 text-right">
                      <div className="flex justify-end gap-1">
                        <Button variant="ghost" size="icon" asChild aria-label={`Edit ${p.name}`}>
                          <Link to={`/dashboard/edit-product/${p._id}`}>
                            <Pencil />
                          </Link>
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          aria-label={`Delete ${p.name}`}
                          className="text-muted-foreground hover:text-destructive"
                          onClick={() => setDeleting(p)}
                        >
                          <Trash2 />
                        </Button>
                      </div>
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
          <ShopPagination page={page} totalPages={data.meta.totalPages} onPage={(p) => update({ page: String(p) })} />
        </div>
      )}

      <AlertDialog open={Boolean(deleting)} onOpenChange={(open) => !open && setDeleting(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete {deleting?.name}?</AlertDialogTitle>
            <AlertDialogDescription>
              It disappears from the shop and from customers' carts. Past orders keep their copy. This cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep product</AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-white hover:bg-destructive/90"
              disabled={remove.isPending}
              onClick={(e) => {
                e.preventDefault()
                if (deleting) remove.mutate(deleting._id, { onSettled: () => setDeleting(null) })
              }}
            >
              {remove.isPending && <Loader2 className="animate-spin" />}
              Delete product
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
