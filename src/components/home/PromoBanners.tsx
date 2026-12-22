import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { produce, type ProduceName } from '@/lib/produce'
import { cn } from '@/lib/utils'

const BANNERS: { title: string; text: string; cta: string; to: string; wash: string; images: ProduceName[] }[] = [
  {
    title: 'Greens for the whole week',
    text: 'Leafy greens, broccoli and herbs from morning deliveries.',
    cta: 'Shop vegetables',
    to: '/shop?category=vegetables',
    wash: 'bg-wash-sage',
    images: ['salad', 'leafy-green', 'herb'],
  },
  {
    title: 'Milk, eggs and cheese, kept cold',
    text: 'Dairy from local farms, delivered in cool bags.',
    cta: 'Shop dairy',
    to: '/shop?category=dairy-eggs',
    wash: 'bg-wash-peach',
    images: ['milk', 'cheese', 'egg'],
  },
]

// Two large banners leading into popular aisles
export function PromoBanners() {
  return (
    <section className="pb-16 md:pb-24">
      <div className="container-gb grid gap-5 md:grid-cols-2">
        {BANNERS.map((b) => {
          const [main, left, right] = b.images
          return (
            <div key={b.title} className={cn('group relative flex min-h-64 overflow-hidden rounded-[2rem] p-7 sm:p-9', b.wash)}>
              <div className="relative z-10 max-w-[55%]">
                <h2 className="text-2xl leading-tight sm:text-3xl">{b.title}</h2>
                <p className="mt-2 text-sm text-foreground/70">{b.text}</p>
                <Button asChild className="mt-6 rounded-full">
                  <Link to={b.to}>
                    {b.cta} <ArrowRight />
                  </Link>
                </Button>
              </div>
              <div className="pointer-events-none absolute right-0 bottom-0 flex w-[50%] items-end justify-center pr-2 pb-4" aria-hidden>
                <img src={produce(left)} alt="" className="-mr-8 mb-2 w-[38%] -rotate-12 drop-shadow-lg transition-transform duration-500 group-hover:-translate-y-1" />
                <img src={produce(main)} alt="" className="relative z-10 w-[62%] drop-shadow-2xl transition-transform duration-500 group-hover:scale-105" />
                <img src={produce(right)} alt="" className="-ml-8 mb-1 w-[34%] rotate-12 drop-shadow-lg transition-transform duration-500 group-hover:-translate-y-1" />
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
