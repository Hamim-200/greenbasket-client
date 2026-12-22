import { useEffect, useState } from 'react'
import { Loader2, Search, SearchX, SlidersHorizontal, X } from 'lucide-react'
import { ProductGrid } from '@/components/product/ProductGrid'
import { ShopFilters } from '@/components/shop/ShopFilters'
import { ShopPagination } from '@/components/shop/ShopPagination'
import { EmptyState } from '@/components/shared/EmptyState'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { useCategories } from '@/hooks/useCatalog'
import { useProducts } from '@/hooks/useCatalog'
import { useDebouncedValue } from '@/hooks/useDebouncedValue'
import { useShopParams } from '@/hooks/useShopParams'
import { getErrorMessage } from '@/lib/errors'
import type { ProductSort } from '@/types/catalog'

const SORT_OPTIONS: { value: ProductSort; label: string }[] = [
  { value: 'newest', label: 'Newest first' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'discount', label: 'Biggest discount' },
  { value: 'name', label: 'Name: A to Z' },
]

export function Shop() {
  const { filters, update, reset, activeCount } = useShopParams()
  const { data, isLoading, isFetching, isError, error } = useProducts(filters)
  const { data: categories } = useCategories()

  // The search box updates the URL 400 ms after the user stops typing
  const [search, setSearch] = useState(filters.q ?? '')
  const debounced = useDebouncedValue(search.trim(), 400)
  useEffect(() => {
    if ((filters.q ?? '') !== debounced) update({ q: debounced || undefined })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debounced])
  useEffect(() => setSearch(filters.q ?? ''), [filters.q])

  const products = data?.data ?? []
  const meta = data?.meta
  const categoryName = categories?.find((c) => c.slug === filters.category)?.name

  const goToPage = (page: number) => {
    update({ page })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const filterPanel = (
    <ShopFilters key={`${filters.minPrice}-${filters.maxPrice}`} filters={filters} onChange={update} onReset={reset} activeCount={activeCount} />
  )

  return (
    <div className="container-gb py-10">
      <header className="mb-8 rounded-2xl bg-secondary/60 px-6 py-8 md:px-10">
        <p className="text-sm font-semibold tracking-wider text-primary uppercase">Shop</p>
        <h1 className="mt-1 text-3xl md:text-4xl">{categoryName ?? 'All groceries'}</h1>
        <p className="mt-2 text-muted-foreground">Fresh products from local stores, delivered to your door.</p>
      </header>

      <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
        <aside className="hidden lg:block">
          <div className="sticky top-24 rounded-2xl border bg-card p-5">{filterPanel}</div>
        </aside>

        <div className="min-w-0">
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products, e.g. mango, rice, milk"
                aria-label="Search products"
                className="h-10 pr-9 pl-9"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  className="absolute top-1/2 right-2 -translate-y-1/2 rounded p-1 text-muted-foreground hover:text-foreground"
                  aria-label="Clear search"
                >
                  <X className="size-4" />
                </button>
              )}
            </div>

            <div className="flex gap-3">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" className="h-10 lg:hidden">
                    <SlidersHorizontal /> Filters
                    {activeCount > 0 && <Badge className="ml-1 h-5 min-w-5 px-1">{activeCount}</Badge>}
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-80 overflow-y-auto">
                  <SheetHeader className="sr-only">
                    <SheetTitle>Filters</SheetTitle>
                  </SheetHeader>
                  <div className="p-5">{filterPanel}</div>
                </SheetContent>
              </Sheet>

              <Select value={filters.sort} onValueChange={(v) => update({ sort: v as ProductSort })}>
                <SelectTrigger className="h-10 w-full min-w-48 sm:w-auto" aria-label="Sort products">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent align="end">
                  {SORT_OPTIONS.map((o) => (
                    <SelectItem key={o.value} value={o.value}>
                      {o.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <p className="mb-4 flex items-center gap-2 text-sm text-muted-foreground" aria-live="polite">
            {meta ? (
              <>
                Showing {meta.total === 0 ? 0 : (meta.page - 1) * meta.limit + 1}-{Math.min(meta.page * meta.limit, meta.total)} of{' '}
                {meta.total} products
              </>
            ) : (
              'Loading products...'
            )}
            {isFetching && !isLoading && <Loader2 className="size-4 animate-spin" />}
          </p>

          {isError ? (
            <EmptyState title="Could not load products" description={getErrorMessage(error)} action={<Button onClick={reset}>Reset filters</Button>} />
          ) : !isLoading && products.length === 0 ? (
            <EmptyState
              icon={SearchX}
              title="No products found"
              description="Try a different search word or remove some filters."
              action={
                <Button
                  onClick={() => {
                    setSearch('')
                    reset()
                  }}
                >
                  Clear all filters
                </Button>
              }
            />
          ) : (
            <div className={isFetching && !isLoading ? 'opacity-60 transition-opacity' : 'transition-opacity'}>
              <ProductGrid products={products} loading={isLoading} skeletons={12} layout="narrow" />
            </div>
          )}

          {meta && (
            <div className="mt-10">
              <ShopPagination page={meta.page} totalPages={meta.totalPages} onPage={goToPage} />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
