import { Leaf, ShieldCheck, Truck, Wallet } from 'lucide-react'
import { Reveal } from '@/components/shared/Reveal'
import { SectionHeading } from '@/components/shared/SectionHeading'

const REASONS = [
  { icon: Leaf, title: 'Fresh & Quality Products', text: 'Stores restock daily, and every product page shows live stock so you know what is fresh.' },
  { icon: Wallet, title: 'Affordable Prices', text: 'Local store prices with weekly discounts. Compare stores and pick the best deal.' },
  { icon: Truck, title: 'Fast Home Delivery', text: 'Same-day delivery across Dhaka. Free on store orders of ৳1,000 or more.' },
  { icon: ShieldCheck, title: 'Secure Payment System', text: 'Pay safely online with Stripe, or choose cash on delivery.' },
]

export function WhyChooseUs() {
  return (
    <section className="section-gb">
      <div className="container-gb">
        <Reveal>
          <SectionHeading eyebrow="Why GreenBasket" title="Why Choose GreenBasket" description="Everything you need from a neighbourhood market, without the queue." />
        </Reveal>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {REASONS.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 0.08}>
              <div className="h-full rounded-2xl border bg-card p-6 transition-colors hover:border-primary/40">
                <span className="flex size-12 items-center justify-center rounded-xl bg-secondary text-primary">
                  <Icon className="size-6" />
                </span>
                <h3 className="mt-5 text-lg">{title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
