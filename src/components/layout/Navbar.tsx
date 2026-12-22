import { useState } from 'react'
import { Link, NavLink } from 'react-router'
import { Menu, ShoppingCart } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { Logo } from '@/components/layout/Logo'
import { ThemeToggle } from '@/components/layout/ThemeToggle'
import { UserMenu } from '@/components/layout/UserMenu'
import { useAuth } from '@/hooks/useAuth'
import { useCartCount } from '@/hooks/useCartCount'
import { PUBLIC_NAV_LINKS, ROLE_HOME } from '@/lib/constants'
import { cn } from '@/lib/utils'

const linkClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    'rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground',
    isActive ? 'text-primary' : 'text-muted-foreground',
  )

export function Navbar() {
  const { user } = useAuth()
  const cartCount = useCartCount()
  const [mobileOpen, setMobileOpen] = useState(false)

  // Visitors and customers see the cart. Managers and admins do not shop.
  const showCart = !user || user.role === 'customer'

  const navLinks = user
    ? [...PUBLIC_NAV_LINKS, { label: 'Dashboard', to: ROLE_HOME[user.role] }]
    : PUBLIC_NAV_LINKS

  return (
    <header className="sticky top-0 z-50 border-b bg-background/85 backdrop-blur supports-[backdrop-filter]:bg-background/70">
      <nav className="container-gb flex h-16 items-center justify-between gap-4">
        <Logo />

        {/* Desktop links */}
        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.to === '/'} className={linkClass}>
              {link.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-1 sm:gap-2">
          <ThemeToggle />
          {showCart && (
            <Button variant="ghost" size="icon" asChild className="relative" aria-label={`Cart with ${cartCount} items`}>
              <Link to="/dashboard/cart">
                <ShoppingCart className="size-5" />
                <span
                  className={cn(
                    'absolute -top-0.5 -right-0.5 flex min-w-5 items-center justify-center rounded-full px-1 text-[11px] font-semibold leading-5',
                    cartCount > 0 ? 'bg-saffron text-saffron-foreground' : 'bg-muted text-muted-foreground',
                  )}
                >
                  {cartCount > 99 ? '99+' : cartCount}
                </span>
              </Link>
            </Button>
          )}

          {user ? (
            <UserMenu />
          ) : (
            <div className="hidden items-center gap-2 sm:flex">
              <Button variant="ghost" asChild>
                <Link to="/login">Login</Link>
              </Button>
              <Button asChild>
                <Link to="/register">Register</Link>
              </Button>
            </div>
          )}

          {/* Mobile menu */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden" aria-label="Open menu">
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <SheetHeader>
                <SheetTitle className="sr-only">Menu</SheetTitle>
                <SheetDescription className="sr-only">Main navigation</SheetDescription>
                <Logo />
              </SheetHeader>
              <div className="flex flex-col gap-1 px-4">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    end={link.to === '/'}
                    className={linkClass}
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </NavLink>
                ))}
              </div>
              {!user && (
                <div className="mt-4 grid gap-2 px-4">
                  <Button variant="outline" asChild onClick={() => setMobileOpen(false)}>
                    <Link to="/login">Login</Link>
                  </Button>
                  <Button asChild onClick={() => setMobileOpen(false)}>
                    <Link to="/register">Register</Link>
                  </Button>
                </div>
              )}
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  )
}
