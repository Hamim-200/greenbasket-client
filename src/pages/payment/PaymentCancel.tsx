import { useEffect, useRef } from 'react'
import { Link, Navigate, useSearchParams } from 'react-router'
import { CircleCheck, Loader2, Undo2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { usePaymentCancel } from '@/hooks/usePayment'
import { PaymentStatusCard } from './PaymentStatusCard'

// Stripe sends the customer here with ?tran_id=... when they press "Back" on the payment page.
// If their card was declined before that, they go on to the "Payment failed" page.
export function PaymentCancel() {
  const [params] = useSearchParams()
  const tranId = params.get('tran_id')
  const cancel = usePaymentCancel()
  const sent = useRef(false)

  useEffect(() => {
    if (tranId && !sent.current) {
      sent.current = true // run once, also in React StrictMode
      cancel.mutate(tranId)
    }
  }, [tranId, cancel])

  if (tranId && (cancel.isPending || cancel.isIdle)) {
    return <PaymentStatusCard icon={Loader2} tone="muted" title="Cancelling your payment" description="One moment..." />
  }

  // Paid in another tab just before cancelling: the payment stands
  if (cancel.data?.data.status === 'Success') {
    return (
      <PaymentStatusCard icon={CircleCheck} tone="success" title="This payment was already completed" description="Your order is placed.">
        <Button asChild><Link to="/dashboard/orders">View my orders</Link></Button>
      </PaymentStatusCard>
    )
  }

  if (cancel.data?.data.status === 'Failed') {
    return <Navigate to="/payment/fail" replace state={{ reason: cancel.data.data.failureReason }} />
  }

  return (
    <PaymentStatusCard
      icon={Undo2}
      tone="warning"
      title="Payment cancelled"
      description="You were not charged. Your cart is still saved, so you can try again or pay in cash on delivery."
    >
      <div className="flex flex-wrap justify-center gap-3">
        <Button asChild><Link to="/dashboard/checkout">Try again</Link></Button>
        <Button variant="outline" asChild><Link to="/dashboard/cart">Back to cart</Link></Button>
      </div>
    </PaymentStatusCard>
  )
}
