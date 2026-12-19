import { cn } from '@/lib/utils'

interface SectionHeadingProps {
  eyebrow?: string
  title: string
  description?: string
  align?: 'left' | 'center'
  className?: string
}

// Same heading style for every homepage section (PDF UI rule 1)
export function SectionHeading({ eyebrow, title, description, align = 'center', className }: SectionHeadingProps) {
  return (
    <div className={cn('mb-10 max-w-2xl space-y-3', align === 'center' && 'mx-auto text-center', className)}>
      {eyebrow && (
        <p className="text-sm font-semibold tracking-wider text-primary uppercase">{eyebrow}</p>
      )}
      <h2 className="text-3xl md:text-4xl">{title}</h2>
      {description && <p className="text-muted-foreground md:text-lg">{description}</p>}
    </div>
  )
}
