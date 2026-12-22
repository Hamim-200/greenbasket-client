import { Reveal } from '@/components/shared/Reveal'
import { SectionHeading } from '@/components/shared/SectionHeading'

const STEPS = [
  { title: 'Find your groceries', text: 'Search, or filter by category, store and price.' },
  { title: 'Fill your basket', text: 'Add items from as many stores as you like.' },
  { title: 'Pay your way', text: 'Pay once by card through Stripe, or cash on delivery.' },
  { title: 'Track every order', text: 'Follow each store order from Confirmed to Delivered.' },
]

export function HowItWorks() {
  return (
    <section className="section-gb border-t">
      <div className="container-gb">
        <Reveal>
          <SectionHeading title="How GreenBasket works" />
        </Reveal>
        <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(({ title, text }, i) => (
            <li key={title} className="border-t-2 border-primary pt-5">
              <span className="text-sm font-semibold text-primary">Step {i + 1}</span>
              <h3 className="mt-1 text-base">{title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
