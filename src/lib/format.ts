// Small formatting helpers used across the app

export function getInitials(name: string) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('')
}

// 1250 -> "৳1,250"
export function formatPrice(amount: number) {
  return `৳${amount.toLocaleString('en-US', { maximumFractionDigits: 2 })}`
}

// "2026-12-22T09:30:00Z" -> "22 Dec 2026, 3:30 PM" (shown in the user's own time zone)
export function formatDate(value: string | Date, withTime = true) {
  return new Date(value).toLocaleString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    ...(withTime ? { hour: 'numeric', minute: '2-digit', hour12: true } : {}),
  })
}

export const plural = (count: number, word: string) => `${count} ${word}${count === 1 ? '' : 's'}`
