import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router'
import { AlertCircle, ArrowLeft, Banknote, CreditCard, Loader2, MapPin, Pencil, Phone, Store } from 'lucide-react'
import { toast } from 'sonner'
import { CheckoutSteps } from '@/components/cart/CheckoutSteps'
import { OrderSummary } from '@/components/cart/OrderSummary'
import { PageHeader } from '@/components/dashboard/PageHeader'
import { ProductImage } from '@/components/product/ProductImage'
import { EmptyState } from '@/components/shared/EmptyState'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { useCheckoutPreview, usePlaceOrder } from '@/hooks/useOrders'
import { loadDelivery } from '@/lib/checkout-draft'
import { getErrorMessage } from '@/lib/errors'
import { formatPrice } from '@/lib/format'
import { cn } from '@/lib/utils'
import type { PaymentMethod } from '@/types/order'

const METHODS: { value: PaymentMethod; title: string; description: string; icon: typeof Banknote; available: boolean }[] = [
  { value: 'cod', title: 'Cash on delivery', description: 'Pay the rider when your groceries arrive.', icon: Banknote, available: true },
  { value: 'online', title: 'Card payment', description: 'Pay now on the secure Stripe page.', icon: CreditCard, available: true },
]

export function Checkout() {
  const navigate = useNavigate()
  const delivery = loadDelivery()
  const { data: cart, isLoading, isError, error, refetch } = useCheckoutPreview()
  const placeOrder = usePlaceOrder()
  const [method, setMethod] = useState<PaymentMethod>('cod')
  const [redirecting, setRedirecting] = useState(false)

  if (!delivery) return <Navigate to="/dashboard/checkout/address" replace />
  if (isLoading) return <Skeleton className="h-[28rem] w-full rounded-xl" />

  if (isError || !cart) {
    return (
      <EmptyState
        icon={AlertCircle}
        title="Nothing to check out"
        description={getErrorMessage(error, 'Your cart could not be loaded.')}
        action={
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => refetch()}>Try again</Button>
            <Button asChild><Link to="/shop">Go to shop</Link></Button>
          </div>
        }
      />
    )
  }

  const handlePlace = () => {
    placeOrder.mutate(
      { delivery, paymentMethod: method },
      {
        onSuccess: (res) => {
          if (res.data.paymentUrl) {
            // Card: leave the site for Stripe Checkout. The order is confirmed when we come back.
            setRedirecting(true)
            window.location.assign(res.data.paymentUrl)
            return
          }
          toast.success(res.message, { description: res.data.orders.map((o) => o.orderNumber).join(', ') })
          navigate('/dashboard/orders', { replace: true, state: { placed: res.data } })
        },
        onError: (err) => {
          toast.error(getErrorMessage(err))
          refetch() // show the latest stock and prices
        },
      },
    )
  }

  return (
    <>
      <PageHeader title="Review and pay" description="Check everything once more, then place your order." />
      <CheckoutSteps current={2} />

      <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="space-y-4">
          {cart.summary.hasProblems && (
            <Alert variant="destructive">
              <AlertCircle />
              <AlertDescription>
                Some items changed since you added them. <Link to="/dashboard/cart" className="underline">Review your cart</Link>.
              </AlertDescription>
            </Alert>
          )}

          <Card className="gap-0 py-0 shadow-none">
            <CardContent className="flex items-start justify-between gap-4 p-5">
              <div className="text-sm">
                <p className="mb-1 font-medium">Delivering to {delivery.name}</p>
                <p className="flex items-center gap-1.5 text-muted-foreground"><Phone className="size-3.5" />{delivery.phone}</p>
                <p className="flex items-start gap-1.5 text-muted-foreground"><MapPin className="mt-0.5 size-3.5 shrink-0" />{delivery.address}</p>
                {delivery.note && <p className="mt-1 text-muted-foreground">Note: {delivery.note}</p>}
              </div>
              <Button variant="outline" size="sm" asChild>
                <Link to="/dashboard/checkout/address"><Pencil /> Change</Link>
              </Button>
            </CardContent>
          </Card>

          {cart.stores.map((group, index) => (
            <Card key={group.store._id} className="gap-0 py-0 shadow-none">
              <CardContent className="p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2 border-b pb-3">
                  <p className="flex items-center gap-2 font-medium"><Store className="size-4 text-primary" />{group.store.name}</p>
                  {cart.stores.length > 1 && <span className="text-xs text-muted-foreground">Order {index + 1} of {cart.stores.length}</span>}
                </div>
                <ul className="divide-y">
                  {group.items.map((line) => (
                    <li key={line.product._id} className="flex items-center gap-3 py-3">
                      <span className="flex size-12 shrink-0 items-center justify-center rounded-md bg-muted/60 p-1.5">
                        <ProductImage src={line.product.image} alt={line.product.name} className="size-full" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="line-clamp-1 text-sm font-medium">{line.product.name}</p>
                        <p className="text-xs text-muted-foreground">{line.quantity} × {formatPrice(line.product.finalPrice)}</p>
                      </div>
                      <span className="text-sm font-medium tabular-nums">{formatPrice(line.lineTotal)}</span>
                    </li>
                  ))}
                </ul>
                <div className="space-y-1 border-t pt-3 text-sm">
                  <div className="flex justify-between text-muted-foreground"><span>Delivery</span><span>{group.deliveryCharge ? formatPrice(group.deliveryCharge) : 'Free'}</span></div>
                  <div className="flex justify-between font-medium"><span>Store total</span><span className="tabular-nums">{formatPrice(group.total)}</span></div>
                </div>
              </CardContent>
            </Card>
          ))}

          <Card className="gap-0 py-0 shadow-none">
            <CardContent className="p-4 sm:p-5">
              <p className="mb-3 font-medium" id="pay-label">Payment method</p>
              <div role="radiogroup" aria-labelledby="pay-label" className="grid gap-3 sm:grid-cols-2">
                {METHODS.map((m) => {
                  const selected = method === m.value
                  return (
                    <button
                      key={m.value}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      disabled={!m.available}
                      onClick={() => setMethod(m.value)}
                      className={cn(
                        'flex items-start gap-3 rounded-lg border p-4 text-left transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none',
                        selected ? 'border-primary bg-primary/5' : 'hover:bg-muted/50',
                        !m.available && 'cursor-not-allowed opacity-55 hover:bg-transparent',
                      )}
                    >
                      <m.icon className={cn('mt-0.5 size-5', selected ? 'text-primary' : 'text-muted-foreground')} />
                      <span>
                        <span className="block text-sm font-medium">{m.title}</span>
                        <span className="block text-xs text-muted-foreground">{m.description}</span>
                      </span>
                    </button>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        <OrderSummary summary={cart.summary} storeCount={cart.stores.length}>
          <Button className="w-full" size="lg" disabled={placeOrder.isPending || redirecting || cart.summary.hasProblems} onClick={handlePlace}>
            {(placeOrder.isPending || redirecting) && <Loader2 className="animate-spin" />}
            {method === 'online' ? (redirecting ? 'Opening Stripe...' : 'Pay with card') : 'Place order'}
          </Button>
          <Button variant="ghost" className="w-full" asChild>
            <Link to="/dashboard/checkout/address"><ArrowLeft /> Back</Link>
          </Button>
          {method === 'online' && (
            <p className="text-center text-xs text-muted-foreground">
              You will pay on Stripe. Test mode: use card 4242 4242 4242 4242, any future date and any CVC.
            </p>
          )}
        </OrderSummary>
      </div>
    </>
  )
}
