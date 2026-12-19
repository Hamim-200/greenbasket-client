import { Link, NavLink } from 'react-router'
import { ArrowLeft } from 'lucide-react'
import { Logo } from '@/components/layout/Logo'
import { DASHBOARD_NAV } from '@/components/layout/dashboardNav'
import { ROLE_LABEL } from '@/lib/constants'
import { cn } from '@/lib/utils'
import type { Role } from '@/types'

interface DashboardSidebarProps {
  role: Role
  // Called after a link is clicked (closes the mobile drawer)
  onNavigate?: () => void
}

export function DashboardSidebar({ role, onNavigate }: DashboardSidebarProps) {
  return (
    <div className="flex h-full flex-col bg-sidebar text-sidebar-foreground">
      <div className="flex h-16 items-center border-b border-sidebar-border px-5">
        <Logo variant="light" />
      </div>

      <div className="px-5 pt-5 pb-2 text-xs font-semibold tracking-wider text-sidebar-foreground/60 uppercase">
        {ROLE_LABEL[role]} menu
      </div>

      <nav className="flex-1 space-y-1 px-3">
        {DASHBOARD_NAV[role].map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end
            onClick={onNavigate}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                isActive
                  ? 'bg-sidebar-primary text-sidebar-primary-foreground shadow-sm'
                  : 'text-sidebar-foreground/85 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
              )
            }
          >
            <item.icon className="size-4.5" />
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-sidebar-border p-3">
        <Link
          to="/shop"
          onClick={onNavigate}
          className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-sidebar-foreground/85 transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
        >
          <ArrowLeft className="size-4.5" />
          Back to shop
        </Link>
      </div>
    </div>
  )
}
