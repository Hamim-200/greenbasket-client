import { useCallback, useMemo } from 'react'
import { useSearchParams } from 'react-router'
import type { ProductFilters, ProductSort } from '@/types/catalog'

const SORTS: ProductSort[] = ['newest', 'price-asc', 'price-desc', 'discount', 'name']
const num = (v: string | null) => (v && !Number.isNaN(Number(v)) ? Number(v) : undefined)

// Shop filters live in the URL (?q=&category=&page=), so a filtered page can be
// shared, bookmarked and survives a reload.
export function useShopParams() {
  const [params, setParams] = useSearchParams()

  const filters = useMemo<ProductFilters>(() => {
    const sort = params.get('sort') as ProductSort | null
    return {
      q: params.get('q') ?? undefined,
      category: params.get('category') ?? undefined,
      store: params.get('store') ?? undefined,
      minPrice: num(params.get('minPrice')),
      maxPrice: num(params.get('maxPrice')),
      onSale: params.get('onSale') === 'true' || undefined,
      inStock: params.get('inStock') === 'true' || undefined,
      sort: sort && SORTS.includes(sort) ? sort : 'newest',
      page: Math.max(1, num(params.get('page')) ?? 1),
      limit: 12,
    }
  }, [params])

  // Change some filters. Any change except the page itself goes back to page 1.
  const update = useCallback(
    (changes: Partial<ProductFilters>) => {
      setParams(
        (prev) => {
          const next = new URLSearchParams(prev)
          for (const [key, value] of Object.entries(changes)) {
            if (value === undefined || value === '' || value === false || value === null) next.delete(key)
            else next.set(key, String(value))
          }
          if (!('page' in changes)) next.delete('page')
          if (next.get('sort') === 'newest') next.delete('sort')
          if (next.get('page') === '1') next.delete('page')
          return next
        },
        { replace: false },
      )
    },
    [setParams],
  )

  const reset = useCallback(() => setParams(new URLSearchParams()), [setParams])

  const activeCount = ['q', 'category', 'store', 'minPrice', 'maxPrice', 'onSale', 'inStock'].filter((k) => params.has(k)).length

  return { filters, update, reset, activeCount }
}
