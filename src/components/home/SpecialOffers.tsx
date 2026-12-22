import { Link } from 'react-router'
import { motion } from 'motion/react'
import { ArrowRight, BadgePercent } from 'lucide-react'
import { ProductImage } from '@/components/product/ProductImage'
import { EmptyState } from '@/components/shared/EmptyState'
import { Reveal } from '@/components/shared/Reveal'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { useOfferProducts } from '@/hooks/useCatalog'
import { formatPrice } from '@/lib/format'

// Products with an active discount, biggest saving first
export function SpecialOffers() {
  const { data, isLoading } = useOfferProducts(6)

  return (
    <section className="section-gb bg-saffron/10">
      <div className="container-gb">
        <Reveal>
          <SectionHeading
            eyebrow="Limited time"
            title="Special Offers"
            description="Fresh deals from local stores. Grab them before they are gone."
          />
        </Reveal>

        {!isLoading && !data?.length ? (
          <EmptyState icon={BadgePercent} title="No offers right now" description="Check back soon for new deals." />
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {isLoading
              ? Array.from({ length: 6 }, (_, i) => <Skeleton key={i} className="h-40 rounded-2xl" />)
              : data!.map((product, i) => (
                  <Reveal key={product._id} delay={i * 0.05}>
                    <motion.div
                      whileHover={{ y: -4 }}
                      className="flex h-full gap-4 rounded-2xl border bg-card p-4 shadow-xs transition-shadow hover:shadow-md"
                    >
                      <div className="relative size-28 shrink-0 rounded-xl bg-secondary/50 p-3">
                        <ProductImage src={product.image} alt={product.name} className="size-full" />
                      </div>
                      <div className="flex min-w-0 flex-1 flex-col">
                        <Badge className="w-fit bg-saffron text-saffron-foreground">
                          Save {product.discountPercent}% · {formatPrice(product.price - product.finalPrice)} off
                        </Badge>
                        <h3 className="mt-2 line-clamp-1 text-base font-semibold">{product.name}</h3>
                        <p className="text-xs text-muted-foreground">
                          {product.store.name} · {product.unit}
                        </p>
                        <div className="mt-1 flex items-baseline gap-2">
                          <span className="font-heading text-lg font-bold text-primary">{formatPrice(product.finalPrice)}</span>
                          <span className="text-sm text-muted-foreground line-through">{formatPrice(product.price)}</span>
                        </div>
                        <Button asChild size="sm" variant="link" className="mt-auto h-auto w-fit p-0">
                          <Link to={`/products/${product._id}`}>
                            Shop Now <ArrowRight />
                          </Link>
                        </Button>
                      </div>
                    </motion.div>
                  </Reveal>
                ))}
          </div>
        )}

        <div className="mt-10 text-center">
          <Button asChild size="lg">
            <Link to="/shop?onSale=true&sort=discount">
              See all offers <ArrowRight />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
