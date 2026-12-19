import {
  ClipboardList,
  LayoutDashboard,
  PackagePlus,
  Receipt,
  ShoppingCart,
  Store,
  UserRound,
  Users,
  type LucideIcon,
} from 'lucide-react'
import type { Role } from '@/types'

export interface DashboardNavItem {
  label: string
  to: string
  icon: LucideIcon
}

// Each role gets its own sidebar (PDF: different navigation per dashboard)
export const DASHBOARD_NAV: Record<Role, DashboardNavItem[]> = {
  customer: [
    { label: 'Overview', to: '/dashboard/customer', icon: LayoutDashboard },
    { label: 'My Cart', to: '/dashboard/cart', icon: ShoppingCart },
    { label: 'My Orders', to: '/dashboard/orders', icon: ClipboardList },
    { label: 'Profile', to: '/dashboard/profile', icon: UserRound },
  ],
  manager: [
    { label: 'Overview', to: '/dashboard/manager', icon: LayoutDashboard },
    { label: 'My Store', to: '/dashboard/my-store', icon: Store },
    { label: 'Add Product', to: '/dashboard/add-product', icon: PackagePlus },
    { label: 'Manage Orders', to: '/dashboard/manage-orders', icon: ClipboardList },
    { label: 'Profile', to: '/dashboard/profile', icon: UserRound },
  ],
  admin: [
    { label: 'Overview', to: '/dashboard/admin', icon: LayoutDashboard },
    { label: 'Store Managers', to: '/dashboard/managers', icon: Users },
    { label: 'Transactions', to: '/dashboard/transactions', icon: Receipt },
    { label: 'Profile', to: '/dashboard/profile', icon: UserRound },
  ],
}
