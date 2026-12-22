import type { ReactNode } from 'react'
import { motion } from 'motion/react'
import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

interface PaymentStatusCardProps {
  icon: LucideIcon
  tone: 'success' | 'warning' | 'danger' | 'muted'
  title: string
  description: ReactNode
  children?: ReactNode
}

const TONE = {
  success: 'bg-success/15 text-success',
  warning: 'bg-warning/15 text-warning',
  danger: 'bg-destructive/10 text-destructive',
  muted: 'bg-secondary text-primary',
}

// Shared layout of the payment success, cancelled and failed pages
export function PaymentStatusCard({ icon: Icon, tone, title, description, children }: PaymentStatusCardProps) {
  return (
    <div className="container-gb py-14 md:py-20">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="mx-auto max-w-lg rounded-2xl border bg-card p-8 text-center"
      >
        <span className={cn('mx-auto flex size-16 items-center justify-center rounded-full', TONE[tone])}>
          <Icon className="size-8" />
        </span>
        <h1 className="mt-5 text-2xl font-semibold">{title}</h1>
        <div className="mx-auto mt-2 max-w-sm text-muted-foreground">{description}</div>
        {children && <div className="mt-6">{children}</div>}
      </motion.div>
    </div>
  )
}
