import { CircleAlert, CircleCheck, CircleX } from 'lucide-react'
import { Link } from 'react-router'
import { cn } from '@/lib/utils'

interface StockBreakdownProps {
  healthy: number // more than 10 in stock
  low: number
  out: number
}

// A single segmented bar: stock states use the status colours, each with an icon and a label
export function StockBreakdown({ healthy, low, out }: StockBreakdownProps) {
  const total = healthy + low + out
  const rows = [
    { label: 'In stock', count: healthy, color: 'bg-success', text: 'text-success', icon: CircleCheck, filter: 'available' },
    { label: 'Low stock (10 or fewer)', count: low, color: 'bg-warning', text: 'text-warning', icon: CircleAlert, filter: 'low' },
    { label: 'Out of stock', count: out, color: 'bg-destructive', text: 'text-destructive', icon: CircleX, filter: 'out' },
  ]

  return (
    <div>
      <div className="flex h-3 w-full gap-0.5 overflow-hidden rounded-full bg-muted" role="img" aria-label={rows.map((r) => `${r.label}: ${r.count}`).join(', ')}>
        {total > 0 &&
          rows.map((r) =>
            r.count ? <span key={r.label} className={cn('h-full first:rounded-l-full last:rounded-r-full', r.color)} style={{ width: `${(r.count / total) * 100}%` }} /> : null,
          )}
      </div>
      <ul className="mt-4 space-y-2.5 text-sm">
        {rows.map((r) => (
          <li key={r.label}>
            <Link to={`/dashboard/my-store?stock=${r.filter}`} className="flex items-center justify-between gap-3 rounded-md hover:text-primary">
              <span className="flex items-center gap-2">
                <r.icon className={cn('size-4', r.text)} />
                {r.label}
              </span>
              <span className="font-medium tabular-nums">{r.count}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
