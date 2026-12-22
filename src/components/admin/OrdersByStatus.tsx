import { OrderStatusBadge } from '@/components/order/OrderStatusBadge'
import type { OrderStatus } from '@/types/order'

// One measure (count) per status: plain horizontal bars in one colour, the badge names each row
export function OrdersByStatus({ data }: { data: { status: OrderStatus; count: number }[] }) {
  const max = Math.max(1, ...data.map((d) => d.count))
  return (
    <ul className="space-y-3">
      {data.map((d) => (
        <li key={d.status} className="grid grid-cols-[9.5rem_1fr_2rem] items-center gap-3 text-sm">
          <OrderStatusBadge status={d.status} />
          <span className="h-2 rounded-full bg-muted">
            <span className="block h-2 rounded-full bg-primary" style={{ width: `${(d.count / max) * 100}%` }} />
          </span>
          <span className="text-right font-medium tabular-nums">{d.count}</span>
        </li>
      ))}
    </ul>
  )
}
