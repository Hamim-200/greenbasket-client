import { Link } from 'react-router'
import { Reveal } from '@/components/shared/Reveal'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { Skeleton } from '@/components/ui/skeleton'
import { useCategories } from '@/hooks/useCatalog'
import { categoryIcon } from '@/lib/category-icons'
import { CATEGORY_PHOTO, ingredient } from '@/lib/ingredients'

export function ShopByCategory() {
  const { data, isLoading } = useCategories()

  return (
    <section className="section-gb">
      <div className="container-gb">
        <Reveal>
          <SectionHeading title="Shop by category" action={{ label: 'View all', to: '/shop' }} />
        </Reveal>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
          {isLoading
            ? Array.from({ length: 8 }, (_, i) => <Skeleton key={i} className="h-40 rounded-2xl" />)
            : data?.map((category) => {
                const Icon = categoryIcon(category.icon)
                const photo = CATEGORY_PHOTO[category.slug]
                return (
                  <Link
                    key={category._id}
                    to={`/shop?category=${category.slug}`}
                    className="group flex flex-col items-center rounded-2xl border bg-card p-4 text-center transition-colors hover:border-primary/40"
                  >
                    <span className="relative flex size-20 items-center justify-center rounded-full bg-muted/70">
                      <Icon className="size-7 text-muted-foreground/50" aria-hidden />
                      {photo && (
                        <img
                          src={ingredient(photo)}
                          alt=""
                          className="absolute inset-2 size-16 object-contain transition-transform group-hover:scale-110"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none'
                          }}
                        />
                      )}
                    </span>
                    <span className="mt-3 text-sm font-semibold">{category.name}</span>
                    <span className="text-xs text-muted-foreground">{category.productCount} items</span>
                  </Link>
                )
              })}
        </div>
      </div>
    </section>
  )
}
