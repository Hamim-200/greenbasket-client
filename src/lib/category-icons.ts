import { Apple, Carrot, Cookie, Croissant, CupSoda, Fish, Milk, ShoppingBasket, Wheat, type LucideIcon } from 'lucide-react'

// The server stores a lucide icon name for each category
const ICONS: Record<string, LucideIcon> = { Apple, Carrot, Cookie, Croissant, CupSoda, Fish, Milk, Wheat }

export const categoryIcon = (name?: string): LucideIcon => (name && ICONS[name]) || ShoppingBasket
