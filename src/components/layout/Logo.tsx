import { Link } from 'react-router'
import { ShoppingBasket } from 'lucide-react'
import { cn } from '@/lib/utils'

interface LogoProps {
  className?: string
  // "light" is used on dark backgrounds (dashboard sidebar)
  variant?: 'default' | 'light'
}

// One logo component used everywhere, so its size and style never differ
export function Logo({ className, variant = 'default' }: LogoProps) {
  return (
    <Link
      to="/"
      aria-label="GreenBasket home"
      className={cn('flex items-center gap-2 font-heading text-xl font-bold tracking-tight', className)}
    >
      <span
        className={cn(
          'flex size-9 items-center justify-center rounded-xl',
          variant === 'light' ? 'bg-sidebar-primary text-sidebar-primary-foreground' : 'bg-primary text-primary-foreground',
        )}
      >
        <ShoppingBasket className="size-5" />
      </span>
      <span className={variant === 'light' ? 'text-sidebar-foreground' : 'text-foreground'}>
        Green<span className={variant === 'light' ? 'text-sidebar-primary' : 'text-primary'}>Basket</span>
      </span>
    </Link>
  )
}
