import { Link, useLocation } from 'react-router'
import { CircleX, RotateCcw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { SUPPORT } from '@/lib/constants'
import { PaymentStatusCard } from './PaymentStatusCard'

// The success and cancel pages send the customer here when the payment did not go through
export function PaymentFail() {
  const reason = (useLocation().state as { reason?: string } | null)?.reason

  return (
    <PaymentStatusCard
      icon={CircleX}
      tone="danger"
      title="Your payment failed"
      description={
        <>
          {reason && <p className="mb-2 font-medium text-foreground">{reason}</p>}
          <p>You were not charged and your cart is still saved. Please try again with the same or another card, or choose cash on delivery.</p>
        </>
      }
    >
      <div className="flex flex-wrap justify-center gap-3">
        <Button asChild><Link to="/dashboard/checkout"><RotateCcw /> Try again</Link></Button>
        <Button variant="outline" asChild><Link to="/dashboard/cart">Back to cart</Link></Button>
      </div>
      <p className="mt-6 text-xs text-muted-foreground">
        Still not working? Contact <a href={`mailto:${SUPPORT.email}`} className="text-primary underline">{SUPPORT.email}</a>.
      </p>
    </PaymentStatusCard>
  )
}
