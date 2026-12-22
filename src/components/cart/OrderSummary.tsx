import type { ReactNode } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { formatPrice, plural } from '@/lib/format'
import type { CartSummary } from '@/types/order'

interface OrderSummaryProps {
  summary: CartSummary
  storeCount: number
  children?: ReactNode // the action button(s)
}

function Row({ label, value, className }: { label: string; value: string; className?: string }) {
  return (
    <div className={`flex justify-between text-sm ${className ?? ''}`}>
      <span className="text-muted-foreground">{label}</span>
      <span className="tabular-nums">{value}</span>
    </div>
  )
}

// Right-hand totals box on the cart and checkout pages
export function OrderSummary({ summary, storeCount, children }: OrderSummaryProps) {
  return (
    <Card className="gap-0 shadow-none lg:sticky lg:top-24">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg">Order summary</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <Row label={`Items (${summary.itemCount})`} value={formatPrice(summary.subtotal)} />
        {summary.discount > 0 && <Row label="Discount" value={`-${formatPrice(summary.discount)}`} className="text-success" />}
        <Row
          label={`Delivery (${plural(storeCount, 'store')})`}
          value={summary.deliveryCharge === 0 ? 'Free' : formatPrice(summary.deliveryCharge)}
        />
        <Separator />
        <div className="flex justify-between text-base font-semibold">
          <span>Total</span>
          <span className="tabular-nums">{formatPrice(summary.total)}</span>
        </div>
        {storeCount > 1 && (
          <p className="text-xs text-muted-foreground">
            Your items come from {storeCount} stores, so you will get {storeCount} separate orders and deliveries.
          </p>
        )}
        {children && <div className="space-y-2 pt-2">{children}</div>}
      </CardContent>
    </Card>
  )
}
