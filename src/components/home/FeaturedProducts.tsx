import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { ProductGrid } from '@/components/product/ProductGrid'
import { EmptyState } from '@/components/shared/EmptyState'
import { Reveal } from '@/components/shared/Reveal'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { Button } from '@/components/ui/button'
import { useFeaturedProducts } from '@/hooks/useCatalog'

export function FeaturedProducts() {
  const { data, isLoading, isError } = useFeaturedProducts(8)

  return (
    <section className="section-gb">
      <div className="container-gb">
        <Reveal>
          <SectionHeading
            eyebrow="Handpicked for you"
            title="Featured Products"
            description="Customer favourites from our partner stores, fresh and ready to deliver."
          />
        </Reveal>
        {isError ? (
          <EmptyState title="Could not load products" description="Please check your connection and refresh the page." />
        ) : !isLoading && !data?.length ? (
          <EmptyState title="No featured products yet" description="Store managers can feature products from their dashboard." />
        ) : (
          <ProductGrid products={data} loading={isLoading} />
        )}
        <div className="mt-10 text-center">
          <Button asChild variant="outline" size="lg">
            <Link to="/shop">
              Browse all products <ArrowRight />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
