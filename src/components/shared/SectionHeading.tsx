import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'

interface SectionHeadingProps {
  title: string
  description?: string
  // Optional link on the right, e.g. "View all"
  action?: { label: string; to: string }
  align?: 'left' | 'center'
  className?: string
}

export function SectionHeading({ title, description, action, align = 'left', className }: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'mb-8 flex flex-col gap-3',
        align === 'center' ? 'items-center text-center' : 'sm:flex-row sm:items-end sm:justify-between',
        className,
      )}
    >
      <div className="max-w-2xl space-y-1.5">
        <h2 className="text-2xl md:text-3xl">{title}</h2>
        {description && <p className="text-muted-foreground">{description}</p>}
      </div>
      {action && (
        <Link to={action.to} className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-primary hover:underline">
          {action.label} <ArrowRight className="size-4" />
        </Link>
      )}
    </div>
  )
}
