import { Link } from 'react-router'
import { ArrowRight, BadgePercent } from 'lucide-react'
import { ProductImage } from '@/components/product/ProductImage'
import { EmptyState } from '@/components/shared/EmptyState'
import { Reveal } from '@/components/shared/Reveal'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { Skeleton } from '@/components/ui/skeleton'
import { useOfferProducts } from '@/hooks/useCatalog'
import { formatPrice } from '@/lib/format'

// Products with an active discount, biggest saving first
export function SpecialOffers() {
  const { data, isLoading } = useOfferProducts(6)

  return (
    <section className="section-gb">
      <div className="container-gb">
        <Reveal>
          <SectionHeading
            title="Special offers"
            description="This week's discounts from local stores."
            action={{ label: 'All offers', to: '/shop?onSale=true&sort=discount' }}
          />
        </Reveal>

        {!isLoading && !data?.length ? (
          <EmptyState icon={BadgePercent} title="No offers right now" description="New deals appear here every week." />
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {isLoading
              ? Array.from({ length: 6 }, (_, i) => <Skeleton key={i} className="h-32 rounded-2xl" />)
              : data!.map((product) => (
                  <Link
                    key={product._id}
                    to={`/products/${product._id}`}
                    className="group flex items-center gap-4 rounded-2xl border bg-card p-3 transition-shadow hover:shadow-md"
                  >
                    <div className="relative size-24 shrink-0 rounded-xl bg-muted/60 p-3">
                      <ProductImage src={product.image} alt={product.name} className="size-full" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-tomato">{product.discountPercent}% off, save {formatPrice(product.price - product.finalPrice)}</p>
                      <h3 className="mt-0.5 line-clamp-1 text-base">{product.name}</h3>
                      <p className="line-clamp-1 text-xs text-muted-foreground">
                        {product.store.name}, per {product.unit}
                      </p>
                      <div className="mt-1.5 flex items-baseline gap-2">
                        <span className="font-bold">{formatPrice(product.finalPrice)}</span>
                        <span className="text-sm text-muted-foreground line-through">{formatPrice(product.price)}</span>
                      </div>
                    </div>
                    <span className="flex shrink-0 items-center gap-1 pr-1 text-sm font-medium text-primary" aria-label="Shop now">
                      <span className="sr-only sm:not-sr-only xl:sr-only">Shop now</span>
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                ))}
          </div>
        )}
      </div>
    </section>
  )
}
