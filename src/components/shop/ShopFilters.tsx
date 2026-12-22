import { useState, type FormEvent } from 'react'
import { RotateCcw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import { Skeleton } from '@/components/ui/skeleton'
import { useCategories, useStores } from '@/hooks/useCatalog'
import { categoryIcon } from '@/lib/category-icons'
import { cn } from '@/lib/utils'
import type { ProductFilters } from '@/types/catalog'

interface ShopFiltersProps {
  filters: ProductFilters
  onChange: (changes: Partial<ProductFilters>) => void
  onReset: () => void
  activeCount: number
}

const ALL_STORES = '__all'

// Category, store, price and availability filters (sidebar on desktop, sheet on mobile)
export function ShopFilters({ filters, onChange, onReset, activeCount }: ShopFiltersProps) {
  const { data: categories, isLoading: loadingCategories } = useCategories()
  const { data: stores } = useStores()
  const [minPrice, setMinPrice] = useState(filters.minPrice?.toString() ?? '')
  const [maxPrice, setMaxPrice] = useState(filters.maxPrice?.toString() ?? '')

  const applyPrice = (event: FormEvent) => {
    event.preventDefault()
    onChange({ minPrice: minPrice ? Number(minPrice) : undefined, maxPrice: maxPrice ? Number(maxPrice) : undefined })
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg">Filters</h2>
        {activeCount > 0 && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setMinPrice('')
              setMaxPrice('')
              onReset()
            }}
          >
            <RotateCcw /> Clear ({activeCount})
          </Button>
        )}
      </div>

      <div className="space-y-2">
        <h3 className="text-sm font-semibold">Category</h3>
        <div className="grid gap-1">
          <CategoryButton active={!filters.category} onClick={() => onChange({ category: undefined })} label="All categories" />
          {loadingCategories
            ? Array.from({ length: 8 }, (_, i) => <Skeleton key={i} className="h-8" />)
            : categories?.map((c) => (
                <CategoryButton
                  key={c._id}
                  active={filters.category === c.slug}
                  onClick={() => onChange({ category: c.slug })}
                  label={c.name}
                  count={c.productCount}
                  icon={categoryIcon(c.icon)}
                />
              ))}
        </div>
      </div>

      <Separator />

      <div className="space-y-2">
        <Label htmlFor="store-filter" className="font-semibold">
          Store
        </Label>
        <Select value={filters.store ?? ALL_STORES} onValueChange={(v) => onChange({ store: v === ALL_STORES ? undefined : v })}>
          <SelectTrigger id="store-filter" className="w-full">
            <SelectValue placeholder="All stores" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL_STORES}>All stores</SelectItem>
            {stores?.map((s) => (
              <SelectItem key={s._id} value={s.slug}>
                {s.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <Separator />

      <form onSubmit={applyPrice} className="space-y-2">
        <h3 className="text-sm font-semibold">Price (৳)</h3>
        <div className="flex items-center gap-2">
          <Input type="number" min={0} inputMode="numeric" placeholder="Min" aria-label="Minimum price" value={minPrice} onChange={(e) => setMinPrice(e.target.value)} />
          <span className="text-muted-foreground">-</span>
          <Input type="number" min={0} inputMode="numeric" placeholder="Max" aria-label="Maximum price" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} />
        </div>
        <Button type="submit" variant="secondary" size="sm" className="w-full">
          Apply price
        </Button>
      </form>

      <Separator />

      <div className="space-y-3">
        <h3 className="text-sm font-semibold">Availability</h3>
        <Toggle label="On sale only" checked={Boolean(filters.onSale)} onChange={(v) => onChange({ onSale: v || undefined })} />
        <Toggle label="In stock only" checked={Boolean(filters.inStock)} onChange={(v) => onChange({ inStock: v || undefined })} />
      </div>
    </div>
  )
}

function CategoryButton({
  active,
  onClick,
  label,
  count,
  icon: Icon,
}: {
  active: boolean
  onClick: () => void
  label: string
  count?: number
  icon?: ReturnType<typeof categoryIcon>
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        'flex items-center gap-2 rounded-lg px-3 py-2 text-left text-sm transition-colors',
        active ? 'bg-primary text-primary-foreground' : 'hover:bg-secondary',
      )}
    >
      {Icon && <Icon className="size-4" />}
      <span className="flex-1">{label}</span>
      {count !== undefined && <span className={cn('text-xs', active ? 'opacity-80' : 'text-muted-foreground')}>{count}</span>}
    </button>
  )
}

function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex cursor-pointer items-center gap-2 text-sm">
      <input type="checkbox" className="size-4 accent-primary" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      {label}
    </label>
  )
}
