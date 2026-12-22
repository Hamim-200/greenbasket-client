import { Link } from 'react-router'
import { Button } from '@/components/ui/button'
import { AddToCartButton } from '@/components/product/AddToCartButton'
import { PriceTag } from '@/components/product/PriceTag'
import { ProductImage } from '@/components/product/ProductImage'
import { StockBadge } from '@/components/product/StockBadge'
import type { Product } from '@/types/catalog'

// One card design for Home, Shop and related products
export function ProductCard({ product }: { product: Product }) {
  const detailsUrl = `/products/${product._id}`

  return (
    <article className="group flex h-full flex-col rounded-2xl border bg-card p-3 transition-shadow hover:shadow-md">
      <Link to={detailsUrl} className="relative block aspect-square overflow-hidden rounded-xl bg-muted/60 p-8">
        <ProductImage src={product.image} alt={product.name} className="size-full transition-transform duration-300 group-hover:scale-105" />
        {product.discountPercent > 0 && (
          <span className="absolute top-3 left-3 rounded-md bg-tomato px-2 py-0.5 text-xs font-semibold text-tomato-foreground">
            -{product.discountPercent}%
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col px-1 pt-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs text-muted-foreground">{product.category?.name}</span>
          <StockBadge stock={product.stock} />
        </div>
        <Link to={detailsUrl} className="mt-1.5 line-clamp-1 font-semibold hover:text-primary">
          {product.name}
        </Link>
        <p className="line-clamp-1 text-xs text-muted-foreground">{product.store?.name}</p>
        <PriceTag
          price={product.price}
          finalPrice={product.finalPrice}
          discountPercent={product.discountPercent}
          unit={product.unit}
          className="mt-auto pt-3"
        />
        <div className="mt-3 grid grid-cols-2 gap-2">
          <Button asChild variant="outline" size="sm">
            <Link to={detailsUrl}>View Details</Link>
          </Button>
          <AddToCartButton product={product} />
        </div>
      </div>
    </article>
  )
}
