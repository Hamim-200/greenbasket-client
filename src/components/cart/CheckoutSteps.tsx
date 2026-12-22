import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'

const STEPS = ['Cart', 'Delivery address', 'Review and pay']

// Cart -> Address -> Review: a real sequence, so the steps are numbered
export function CheckoutSteps({ current }: { current: 0 | 1 | 2 }) {
  return (
    <ol className="mb-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm">
      {STEPS.map((step, index) => {
        const done = index < current
        const active = index === current
        return (
          <li key={step} className="flex items-center gap-3">
            <span className={cn('flex items-center gap-2', active ? 'font-medium text-foreground' : 'text-muted-foreground')}>
              <span
                className={cn(
                  'flex size-6 items-center justify-center rounded-full border text-xs',
                  done && 'border-primary bg-primary text-primary-foreground',
                  active && 'border-primary text-primary',
                )}
              >
                {done ? <Check className="size-3.5" /> : index + 1}
              </span>
              {step}
            </span>
            {index < STEPS.length - 1 && <span className="hidden h-px w-8 bg-border sm:block" />}
          </li>
        )
      })}
    </ol>
  )
}
