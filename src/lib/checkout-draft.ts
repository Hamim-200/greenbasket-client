import type { DeliveryInfo } from '@/types/order'

// The delivery address typed on /dashboard/checkout/address, read again on /dashboard/checkout.
// It is not secret, so localStorage is fine. It also pre-fills the form next time.
const KEY = 'gb-delivery'

export function saveDelivery(delivery: DeliveryInfo) {
  localStorage.setItem(KEY, JSON.stringify(delivery))
}

export function loadDelivery(): DeliveryInfo | null {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? (JSON.parse(raw) as DeliveryInfo) : null
  } catch {
    return null
  }
}

export function clearDelivery() {
  localStorage.removeItem(KEY)
}
