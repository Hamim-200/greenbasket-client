import { Leaf, ShieldCheck, Truck, Wallet } from 'lucide-react'
import { Reveal } from '@/components/shared/Reveal'
import { SectionHeading } from '@/components/shared/SectionHeading'

const REASONS = [
  { icon: Leaf, title: 'Fresh & quality products', text: 'Stores restock daily and every product shows its live stock.' },
  { icon: Wallet, title: 'Affordable prices', text: 'Local store prices with weekly discounts you can compare.' },
  { icon: Truck, title: 'Fast home delivery', text: 'Same-day delivery in Dhaka, free on store orders from ৳1,000.' },
  { icon: ShieldCheck, title: 'Secure payment system', text: 'Pay by card through Stripe, or cash on delivery.' },
]

export function WhyChooseUs() {
  return (
    <section className="section-gb">
      <div className="container-gb">
        <Reveal>
          <SectionHeading title="Why choose GreenBasket" />
        </Reveal>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {REASONS.map(({ icon: Icon, title, text }) => (
            <div key={title}>
              <Icon className="size-6 text-primary" />
              <h3 className="mt-4 text-base">{title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
