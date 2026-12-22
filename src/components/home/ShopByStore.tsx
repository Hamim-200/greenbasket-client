import { Link } from 'react-router'
import { motion } from 'motion/react'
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
    <section className="section-gb">
      <div className="container-gb">
        <Reveal>
          <SectionHeading eyebrow="Local partners" title="Shop by Store" description="Every product comes from a real store in your city. Pick your favourite." />
        </Reveal>
        {!isLoading && !data?.length ? (
          <EmptyState icon={Store} title="No stores yet" />
        ) : (
          <div className="grid gap-5 md:grid-cols-3">
            {isLoading
              ? Array.from({ length: 3 }, (_, i) => <Skeleton key={i} className="h-48 rounded-2xl" />)
              : data!.map((store, i) => (
                  <Reveal key={store._id} delay={i * 0.08}>
                    <motion.div whileHover={{ y: -4 }} className="h-full">
                      <Link
                        to={`/shop?store=${store.slug}`}
                        className="group flex h-full flex-col rounded-2xl border bg-card p-6 transition-shadow hover:shadow-md"
                      >
                        <div className="flex items-center gap-4">
                          <span className="flex size-14 items-center justify-center rounded-xl bg-sidebar font-heading text-lg font-bold text-sidebar-primary">
                            {getInitials(store.name)}
                          </span>
                          <div>
                            <h3 className="text-lg group-hover:text-primary">{store.name}</h3>
                            <p className="text-xs text-muted-foreground">{store.productCount} products</p>
                          </div>
                        </div>
                        <p className="mt-4 line-clamp-2 text-sm text-muted-foreground">{store.description}</p>
                        <p className="mt-3 flex items-start gap-1.5 text-xs text-muted-foreground">
                          <MapPin className="mt-0.5 size-3.5 shrink-0 text-primary" /> {store.address}
                        </p>
                        <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                          Visit store <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                        </span>
                      </Link>
                    </motion.div>
                  </Reveal>
                ))}
          </div>
        )}
      </div>
    </section>
  )
}
