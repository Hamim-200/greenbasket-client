import { Link } from 'react-router'
import { motion } from 'motion/react'
import { Reveal } from '@/components/shared/Reveal'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { Skeleton } from '@/components/ui/skeleton'
import { useCategories } from '@/hooks/useCatalog'
import { categoryIcon } from '@/lib/category-icons'

export function ShopByCategory() {
  const { data, isLoading } = useCategories()

  return (
    <section className="section-gb bg-secondary/40">
      <div className="container-gb">
        <Reveal>
          <SectionHeading eyebrow="Browse" title="Shop by Category" description="Find what you need in a tap." />
        </Reveal>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {isLoading
            ? Array.from({ length: 8 }, (_, i) => <Skeleton key={i} className="h-32 rounded-2xl" />)
            : data?.map((category, i) => {
                const Icon = categoryIcon(category.icon)
                return (
                  <Reveal key={category._id} delay={i * 0.04}>
                    <motion.div whileHover={{ y: -4 }}>
                      <Link
                        to={`/shop?category=${category.slug}`}
                        className="flex h-full flex-col items-center gap-3 rounded-2xl border bg-card p-5 text-center transition-colors hover:border-primary/50"
                      >
                        <span className="flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary">
                          <Icon className="size-7" />
                        </span>
                        <span className="font-heading font-semibold">{category.name}</span>
                        <span className="text-xs text-muted-foreground">{category.productCount} products</span>
                      </Link>
                    </motion.div>
                  </Reveal>
                )
              })}
        </div>
      </div>
    </section>
  )
}
