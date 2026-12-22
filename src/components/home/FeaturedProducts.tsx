import { ProductGrid } from '@/components/product/ProductGrid'
import { EmptyState } from '@/components/shared/EmptyState'
import { Reveal } from '@/components/shared/Reveal'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { useFeaturedProducts } from '@/hooks/useCatalog'

export function FeaturedProducts() {
  const { data, isLoading, isError } = useFeaturedProducts(8)

  return (
    <section className="section-gb bg-muted/40">
      <div className="container-gb">
        <Reveal>
          <SectionHeading title="Featured products" description="Popular picks from our partner stores." action={{ label: 'Shop all', to: '/shop' }} />
        </Reveal>
        {isError ? (
          <EmptyState title="Could not load products" description="Check your connection and refresh the page." />
        ) : !isLoading && !data?.length ? (
          <EmptyState title="No featured products yet" description="Store managers can feature products from their dashboard." />
        ) : (
          <ProductGrid products={data} loading={isLoading} />
        )}
      </div>
    </section>
  )
}
