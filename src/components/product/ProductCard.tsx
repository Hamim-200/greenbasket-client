import { Link } from 'react-router'
import { motion } from 'motion/react'
import { Eye, Store } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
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
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border bg-card shadow-xs transition-shadow hover:shadow-md"
    >
      <Link to={detailsUrl} className="relative block aspect-square bg-secondary/40 p-6">
        <ProductImage
          src={product.image}
          alt={product.name}
          className="size-full transition-transform duration-300 group-hover:scale-105"
        />
        {product.discountPercent > 0 && (
          <Badge className="absolute top-3 left-3 bg-saffron text-saffron-foreground">-{product.discountPercent}%</Badge>
        )}
        <StockBadge stock={product.stock} className="absolute top-3 right-3 bg-card" />
      </Link>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <p className="text-xs font-medium tracking-wide text-primary uppercase">{product.category?.name}</p>
        <Link to={detailsUrl} className="line-clamp-1 font-heading text-base font-semibold hover:text-primary">
          {product.name}
        </Link>
        <p className="flex items-center gap-1 text-xs text-muted-foreground">
          <Store className="size-3.5" /> <span className="line-clamp-1">{product.store?.name}</span>
        </p>
        <PriceTag
          price={product.price}
          finalPrice={product.finalPrice}
          discountPercent={product.discountPercent}
          unit={product.unit}
          className="mt-auto pt-2"
        />
        <div className="flex gap-2 pt-1">
          <Button asChild variant="outline" size="sm" className="flex-1">
            <Link to={detailsUrl}>
              <Eye /> View Details
            </Link>
          </Button>
          <AddToCartButton product={product} className="flex-1" />
        </div>
      </div>
    </motion.article>
  )
}
