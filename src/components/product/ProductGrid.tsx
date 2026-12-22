import { ProductCard } from '@/components/product/ProductCard'
import { ProductCardSkeleton } from '@/components/product/ProductCardSkeleton'
import type { Product } from '@/types/catalog'

interface ProductGridProps {
  products?: Product[]
  loading?: boolean
  skeletons?: number
  // "wide" = 4 columns on large screens (full-width pages); "narrow" = 3 (next to a sidebar)
  layout?: 'wide' | 'narrow'
}

// Responsive grid: 1 column on phones, up to 4 on desktops
export function ProductGrid({ products = [], loading, skeletons = 8, layout = 'wide' }: ProductGridProps) {
  return (
    <div
      className={
        layout === 'wide'
          ? 'grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
          : 'grid gap-5 sm:grid-cols-2 xl:grid-cols-3'
      }
    >
      {loading
        ? Array.from({ length: skeletons }, (_, i) => <ProductCardSkeleton key={i} />)
        : products.map((product) => <ProductCard key={product._id} product={product} />)}
    </div>
  )
}
