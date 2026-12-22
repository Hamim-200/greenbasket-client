import { CreditCard, PackageCheck, Search, ShoppingCart } from 'lucide-react'
import { Reveal } from '@/components/shared/Reveal'
import { SectionHeading } from '@/components/shared/SectionHeading'

const STEPS = [
  { icon: Search, title: 'Find your groceries', text: 'Search, filter by category or store, and compare prices.' },
  { icon: ShoppingCart, title: 'Fill your basket', text: 'Add items from as many stores as you like into one cart.' },
  { icon: CreditCard, title: 'Pay your way', text: 'Check out once with Stripe or cash on delivery.' },
  { icon: PackageCheck, title: 'Track and receive', text: 'Follow each store order from Confirmed to Delivered.' },
]

export function HowItWorks() {
  return (
    <section className="section-gb bg-sidebar text-sidebar-foreground">
      <div className="container-gb">
        <Reveal>
          <SectionHeading
            eyebrow="Simple as 1-2-3-4"
            title="How GreenBasket Works"
            className="[&_h2]:text-sidebar-foreground [&_p:last-child]:text-sidebar-foreground/70 [&_p:first-child]:text-sidebar-primary"
          />
        </Reveal>
        <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 0.1}>
              <li className="relative text-center">
                <span className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-sidebar-accent text-sidebar-primary">
                  <Icon className="size-7" />
                </span>
                <span className="absolute top-0 left-1/2 ml-6 flex size-7 items-center justify-center rounded-full bg-sidebar-primary text-sm font-bold text-sidebar-primary-foreground">
                  {i + 1}
                </span>
                <h3 className="mt-5 text-lg text-sidebar-foreground">{title}</h3>
                <p className="mt-2 text-sm text-sidebar-foreground/70">{text}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
