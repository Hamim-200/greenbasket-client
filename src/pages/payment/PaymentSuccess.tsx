import { Link, useSearchParams } from 'react-router'
import { CircleCheck, CircleX, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { usePaymentConfirm } from '@/hooks/usePayment'
import { getErrorMessage } from '@/lib/errors'
import { formatPrice } from '@/lib/format'
import { PaymentStatusCard } from './PaymentStatusCard'

// Stripe sends the customer here with ?session_id=... after paying.
// We only show "paid" after our server has checked the session with Stripe.
export function PaymentSuccess() {
  const [params] = useSearchParams()
  const sessionId = params.get('session_id')
  const { data, isLoading, isError, error } = usePaymentConfirm(sessionId)
  const result = data?.data

  if (!sessionId || isError) {
    return (
      <PaymentStatusCard
        icon={CircleX}
        tone="danger"
        title="We could not check this payment"
        description={sessionId ? getErrorMessage(error) : 'This link is missing its payment details.'}
      >
        <Button asChild><Link to="/dashboard/orders">Go to my orders</Link></Button>
      </PaymentStatusCard>
    )
  }

  if (isLoading || result?.status === 'Pending') {
    return (
      <PaymentStatusCard
        icon={Loader2}
        tone="muted"
        title="Checking your payment"
        description={result ? 'Stripe is still processing it. This page updates by itself.' : 'One moment while we confirm with Stripe.'}
      >
        {result && (
          <Button variant="outline" asChild><Link to="/dashboard/orders">Check my orders later</Link></Button>
        )}
      </PaymentStatusCard>
    )
  }

  if (result?.status !== 'Success') {
    return (
      <PaymentStatusCard
        icon={CircleX}
        tone="danger"
        title="Payment not completed"
        description={`${result?.failureReason || 'The payment did not go through.'} Nothing was charged and your cart is still saved.`}
      >
        <Button asChild><Link to="/dashboard/cart">Back to cart</Link></Button>
      </PaymentStatusCard>
    )
  }

  return (
    <PaymentStatusCard
      icon={CircleCheck}
      tone="success"
      title="Payment successful"
      description={`We received ${formatPrice(result.amount)}. Your order${result.orders.length > 1 ? 's are' : ' is'} now with the store.`}
    >
      <ul className="mb-6 divide-y rounded-lg border text-left text-sm">
        {result.orders.map((order) => (
          <li key={order._id} className="flex items-center justify-between gap-3 px-4 py-3">
            <span>
              <span className="block font-medium">{order.orderNumber}</span>
              <span className="text-muted-foreground">{order.store?.name}</span>
            </span>
            <span className="tabular-nums">{formatPrice(order.total)}</span>
          </li>
        ))}
      </ul>
      <p className="mb-4 text-xs text-muted-foreground">Payment id {result.tranId}</p>
      <div className="flex flex-wrap justify-center gap-3">
        <Button asChild><Link to="/dashboard/orders">View my orders</Link></Button>
        <Button variant="outline" asChild><Link to="/shop">Keep shopping</Link></Button>
      </div>
    </PaymentStatusCard>
  )
}
