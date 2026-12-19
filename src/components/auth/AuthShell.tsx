import type { ReactNode } from 'react'
import { motion } from 'motion/react'
import { BadgeCheck, Store, Truck } from 'lucide-react'
import { Logo } from '@/components/layout/Logo'

const POINTS = [
  { icon: Store, text: 'Fresh groceries from trusted local stores' },
  { icon: Truck, text: 'Free delivery on store orders from ৳1,000' },
  { icon: BadgeCheck, text: 'Secure payments with Stripe or cash on delivery' },
]

// Two-column layout for Login and Register: brand panel + form card
export function AuthShell({ title, subtitle, children }: { title: string; subtitle: string; children: ReactNode }) {
  return (
    <section className="container-gb py-10 md:py-16">
      <div className="mx-auto grid max-w-5xl overflow-hidden rounded-2xl border bg-card shadow-sm lg:grid-cols-2">
        <div className="relative hidden flex-col justify-between bg-sidebar p-10 text-sidebar-foreground lg:flex">
          <Logo variant="light" />
          <div>
            <h2 className="font-heading text-3xl font-bold leading-tight text-sidebar-foreground">
              Your neighbourhood market, <span className="text-sidebar-primary">one basket away.</span>
            </h2>
            <ul className="mt-8 grid gap-4">
              {POINTS.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-3 text-sm text-sidebar-foreground/85">
                  <span className="flex size-9 items-center justify-center rounded-lg bg-sidebar-accent">
                    <Icon className="size-4 text-sidebar-primary" />
                  </span>
                  {text}
                </li>
              ))}
            </ul>
          </div>
          <p className="text-xs text-sidebar-foreground/60">Shop by store, pay once, track every order.</p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="p-6 sm:p-10"
        >
          <h1 className="font-heading text-2xl font-bold sm:text-3xl">{title}</h1>
          <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
          <div className="mt-8">{children}</div>
        </motion.div>
      </div>
    </section>
  )
}

export function OrDivider() {
  return (
    <div className="my-6 flex items-center gap-3 text-xs uppercase tracking-wide text-muted-foreground">
      <span className="h-px flex-1 bg-border" /> or <span className="h-px flex-1 bg-border" />
    </div>
  )
}
