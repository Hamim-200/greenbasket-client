import { useState } from 'react'
import { useLocation } from 'react-router'
import { Menu } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { DashboardSidebar } from '@/components/layout/DashboardSidebar'
import { DASHBOARD_NAV } from '@/components/layout/dashboardNav'
import { ThemeToggle } from '@/components/layout/ThemeToggle'
import { UserMenu } from '@/components/layout/UserMenu'
import type { AppUser } from '@/types'

// Pages reached from a button rather than the sidebar
const EXTRA_TITLES: Record<string, string> = {
  '/dashboard/checkout/address': 'Checkout',
  '/dashboard/checkout': 'Checkout',
  '/dashboard/pending': 'Approval',
}

// Pages with an id in the address

const titleFromPrefix = (pathname: string) => (pathname.startsWith('/dashboard/edit-product/') ? 'Edit Product' : undefined)

export function DashboardTopbar({ user }: { user: AppUser }) {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  // Page title = the sidebar label of the current page (or of a page that is not in the sidebar)
  const current = DASHBOARD_NAV[user.role].find((item) => item.to === pathname)
  const title = current?.label ?? EXTRA_TITLES[pathname] ?? titleFromPrefix(pathname) ?? 'Dashboard'

  return (
    <header className="sticky top-0 z-40 flex h-16 items-center gap-3 border-b bg-background/85 px-4 backdrop-blur sm:px-6">
      {/* Mobile / tablet sidebar */}
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open dashboard menu">
            <Menu className="size-5" />
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-72 border-none p-0">
          <SheetTitle className="sr-only">Dashboard menu</SheetTitle>
          <SheetDescription className="sr-only">Dashboard navigation</SheetDescription>
          <DashboardSidebar role={user.role} onNavigate={() => setOpen(false)} />
        </SheetContent>
      </Sheet>

      <div className="min-w-0 flex-1">
        <h1 className="truncate text-lg sm:text-xl">{title}</h1>
      </div>

      <div className="hidden text-right sm:block">
        <p className="text-sm font-medium leading-tight">{user.name}</p>
        <p className="text-xs text-muted-foreground">{user.email}</p>
      </div>
      <div className="flex items-center gap-1">
        <ThemeToggle />
        <UserMenu />
      </div>
    </header>
  )
}
