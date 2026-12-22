import { Link } from 'react-router'
import { CircleX } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { SUPPORT } from '@/lib/constants'
import { PaymentStatusCard } from './PaymentStatusCard'

export function PaymentFail() {
  return (
    <PaymentStatusCard
      icon={CircleX}
      tone="danger"
      title="Payment failed"
      description={
        <>
          Your card was not charged and your cart is still saved. Try another card, choose cash on delivery, or contact us at{' '}
          <a href={`mailto:${SUPPORT.email}`} className="text-primary underline">{SUPPORT.email}</a>.
        </>
      }
    >
      <div className="flex flex-wrap justify-center gap-3">
        <Button asChild><Link to="/dashboard/checkout">Try again</Link></Button>
        <Button variant="outline" asChild><Link to="/dashboard/cart">Back to cart</Link></Button>
      </div>
    </PaymentStatusCard>
  )
}
