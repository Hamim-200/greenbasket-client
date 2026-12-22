import type { Role } from '@/types'

export const APP_NAME = 'GreenBasket'
export const APP_TAGLINE = 'Fresh groceries from local stores, delivered to your door.'

// Contact details shown in the footer and on the Contact Support page.
// Replace with your own before submission if you like.
export const SUPPORT = {
  email: 'support@greenbasket.com',
  phone: '+880 1700-000000',
  address: 'House 12, Road 5, Dhanmondi, Dhaka 1205',
  hours: 'Every day, 8 AM to 10 PM',
}

export const PUBLIC_NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
]

// Where each role lands after login and when opening "Dashboard"
export const ROLE_HOME: Record<Role, string> = {
  customer: '/dashboard/customer',
  manager: '/dashboard/manager',
  admin: '/dashboard/admin',
}

export const ROLE_LABEL: Record<Role, string> = {
  customer: 'Customer',
  manager: 'Store Manager',
  admin: 'Admin',
}

// The 8 seeded categories (slugs must match the server seed)
export const CATEGORIES = [
  { name: 'Fruits', slug: 'fruits' },
  { name: 'Vegetables', slug: 'vegetables' },
  { name: 'Dairy & Eggs', slug: 'dairy-eggs' },
  { name: 'Meat & Fish', slug: 'meat-fish' },
  { name: 'Bakery', slug: 'bakery' },
  { name: 'Beverages', slug: 'beverages' },
  { name: 'Snacks', slug: 'snacks' },
  { name: 'Pantry Staples', slug: 'pantry-staples' },
]

// Same list as the server (constants/index.js)
export const PRODUCT_UNITS = ['kg', '500 g', '250 g', 'g', 'litre', '500 ml', 'ml', 'piece', 'dozen', 'pack', 'bundle'] as const

export const LOW_STOCK_LIMIT = 10
