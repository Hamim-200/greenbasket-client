import { Link } from 'react-router'
import { ArrowRight, MapPin, Store } from 'lucide-react'
import { EmptyState } from '@/components/shared/EmptyState'
import { Reveal } from '@/components/shared/Reveal'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { Skeleton } from '@/components/ui/skeleton'
import { useStores } from '@/hooks/useCatalog'
import { getInitials } from '@/lib/format'

export function ShopByStore() {
  const { data, isLoading } = useStores()

  return (
    <section className="section-gb bg-muted/40">
      <div className="container-gb">
        <Reveal>
          <SectionHeading title="Shop by store" description="Real shops in your city. Pick one and see everything it sells." />
        </Reveal>
        {!isLoading && !data?.length ? (
          <EmptyState icon={Store} title="No stores yet" description="Approved stores appear here." />
        ) : (
          <div className="grid gap-4 md:grid-cols-3">
            {isLoading
              ? Array.from({ length: 3 }, (_, i) => <Skeleton key={i} className="h-44 rounded-2xl" />)
              : data!.map((store) => (
                  <Link key={store._id} to={`/shop?store=${store.slug}`} className="group rounded-2xl border bg-card p-6 transition-shadow hover:shadow-md">
                    <div className="flex items-center gap-3">
                      <span className="flex size-11 items-center justify-center rounded-full bg-secondary text-sm font-semibold text-secondary-foreground">
                        {getInitials(store.name)}
                      </span>
                      <div>
                        <h3 className="text-base">{store.name}</h3>
                        <p className="text-xs text-muted-foreground">{store.productCount} products</p>
                      </div>
                    </div>
                    <p className="mt-4 line-clamp-2 text-sm text-muted-foreground">{store.description}</p>
                    <p className="mt-3 flex items-start gap-1.5 text-xs text-muted-foreground">
                      <MapPin className="mt-0.5 size-3.5 shrink-0" /> {store.address}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
                      Visit store <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                ))}
          </div>
        )}
      </div>
    </section>
  )
}
