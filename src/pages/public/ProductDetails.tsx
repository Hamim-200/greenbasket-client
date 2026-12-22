import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { motion } from 'motion/react'
import { ArrowLeft, ChevronRight, MapPin, Minus, PackageX, Phone, Plus, ShieldCheck, Store, Tag, Truck } from 'lucide-react'
import { AddToCartButton } from '@/components/product/AddToCartButton'
import { PriceTag } from '@/components/product/PriceTag'
import { ProductGrid } from '@/components/product/ProductGrid'
import { ProductImage } from '@/components/product/ProductImage'
import { StockBadge } from '@/components/product/StockBadge'
import { EmptyState } from '@/components/shared/EmptyState'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { Skeleton } from '@/components/ui/skeleton'
import { useAuth } from '@/hooks/useAuth'
import { useProduct } from '@/hooks/useCatalog'
import { formatPrice } from '@/lib/format'

const MAX_QTY = 50

export function ProductDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const { data, isLoading, isError } = useProduct(id)
  const [quantity, setQuantity] = useState(1)

  if (isLoading) return <DetailsSkeleton />

  if (isError || !data) {
    return (
      <div className="container-gb py-16">
        <EmptyState
          icon={PackageX}
          title="Product not found"
          description="It may have been removed or is no longer available."
          action={
            <Button asChild>
              <Link to="/shop">Back to shop</Link>
            </Button>
          }
        />
      </div>
    )
  }

  const { product, related } = data
  const maxQty = Math.min(product.stock, MAX_QTY)
  const isCustomerView = !user || user.role === 'customer'

  return (
    <div className="container-gb py-8 md:py-12">
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
        <Button variant="ghost" size="sm" onClick={() => navigate(-1)} className="mr-2 -ml-2">
          <ArrowLeft /> Back
        </Button>
        <Link to="/shop" className="hover:text-primary">Shop</Link>
        <ChevronRight className="size-4" />
        <Link to={`/shop?category=${product.category.slug}`} className="hover:text-primary">
          {product.category.name}
        </Link>
        <ChevronRight className="size-4" />
        <span className="line-clamp-1 text-foreground">{product.name}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="relative aspect-square rounded-2xl border bg-muted/50 p-12"
        >
          <ProductImage src={product.image} alt={product.name} className="size-full" />
          {product.discountPercent > 0 && (
            <Badge className="absolute top-5 left-5 rounded-md bg-tomato px-2.5 py-1 text-sm text-tomato-foreground">
              -{product.discountPercent}% OFF
            </Badge>
          )}
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.1 }}>
          <Link
            to={`/shop?category=${product.category.slug}`}
            className="text-sm font-semibold tracking-wider text-primary uppercase hover:underline"
          >
            {product.category.name}
          </Link>
          <h1 className="mt-2 text-3xl md:text-4xl">{product.name}</h1>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <StockBadge stock={product.stock} />
            {product.stock > 0 && <span className="text-sm text-muted-foreground">{product.stock} available</span>}
          </div>

          <div className="mt-6 rounded-2xl bg-secondary/50 p-5">
            <PriceTag price={product.price} finalPrice={product.finalPrice} discountPercent={product.discountPercent} unit={product.unit} size="lg" />
            {product.discountPercent > 0 && (
              <p className="mt-2 flex items-center gap-1.5 text-sm font-medium text-success">
                <Tag className="size-4" /> You save {formatPrice(product.price - product.finalPrice)} per {product.unit}
              </p>
            )}
            <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
              <div>
                <dt className="text-muted-foreground">Regular price</dt>
                <dd className="font-medium">{formatPrice(product.price)}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Discounted price</dt>
                <dd className="font-medium">{product.discountPercent > 0 ? formatPrice(product.finalPrice) : 'No discount'}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Unit</dt>
                <dd className="font-medium">{product.unit}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Stock</dt>
                <dd className="font-medium">{product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}</dd>
              </div>
            </dl>
          </div>

          <p className="mt-6 leading-relaxed text-muted-foreground">{product.description}</p>

          {isCustomerView && (
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <div className="flex items-center rounded-lg border" role="group" aria-label="Quantity">
                <Button variant="ghost" size="icon" onClick={() => setQuantity((q) => Math.max(1, q - 1))} disabled={quantity <= 1} aria-label="Decrease quantity">
                  <Minus />
                </Button>
                <span className="w-10 text-center font-semibold" aria-live="polite">
                  {quantity}
                </span>
                <Button variant="ghost" size="icon" onClick={() => setQuantity((q) => Math.min(maxQty, q + 1))} disabled={quantity >= maxQty} aria-label="Increase quantity">
                  <Plus />
                </Button>
              </div>
              <AddToCartButton product={product} quantity={quantity} size="lg" className="flex-1 sm:flex-none" />
              {product.stock > 0 && (
                <span className="text-sm text-muted-foreground">Total: {formatPrice(product.finalPrice * quantity)}</span>
              )}
            </div>
          )}

          <Separator className="my-8" />

          <div className="rounded-2xl border p-5">
            <h2 className="flex items-center gap-2 text-lg">
              <Store className="size-5 text-primary" /> Sold by {product.store.name}
            </h2>
            <p className="mt-2 flex items-start gap-2 text-sm text-muted-foreground">
              <MapPin className="mt-0.5 size-4 shrink-0" /> {product.store.address}
            </p>
            {product.store.phone && (
              <p className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="size-4" /> {product.store.phone}
              </p>
            )}
            <Button asChild variant="link" className="mt-2 h-auto p-0">
              <Link to={`/shop?store=${product.store.slug}`}>More from this store</Link>
            </Button>
          </div>

          <ul className="mt-6 grid gap-3 text-sm text-muted-foreground sm:grid-cols-2">
            <li className="flex items-center gap-2">
              <Truck className="size-4 text-primary" /> Free delivery on store orders from ৳1,000
            </li>
            <li className="flex items-center gap-2">
              <ShieldCheck className="size-4 text-primary" /> Pay with Stripe or cash on delivery
            </li>
          </ul>
        </motion.div>
      </div>

      {related.length > 0 && (
        <section className="mt-20">
          <SectionHeading title="You may also like" description={`More from ${product.category.name}`} />
          <ProductGrid products={related} />
        </section>
      )}
    </div>
  )
}

function DetailsSkeleton() {
  return (
    <div className="container-gb grid gap-10 py-12 lg:grid-cols-2">
      <Skeleton className="aspect-square rounded-3xl" />
      <div className="space-y-4">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-10 w-3/4" />
        <Skeleton className="h-6 w-32" />
        <Skeleton className="h-40 w-full rounded-2xl" />
        <Skeleton className="h-24 w-full" />
        <Skeleton className="h-12 w-60" />
      </div>
    </div>
  )
}
