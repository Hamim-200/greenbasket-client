import { Link, useNavigate } from 'react-router'
import { AlertCircle, ShoppingBasket, Store, Truck } from 'lucide-react'
import { CartLineItem } from '@/components/cart/CartLineItem'
import { CheckoutSteps } from '@/components/cart/CheckoutSteps'
import { OrderSummary } from '@/components/cart/OrderSummary'
import { PageHeader } from '@/components/dashboard/PageHeader'
import { EmptyState } from '@/components/shared/EmptyState'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { useCart, useClearCart } from '@/hooks/useCart'
import { formatPrice, plural } from '@/lib/format'

export function Cart() {
  const navigate = useNavigate()
  const { data: cart, isLoading, isError, refetch } = useCart()
  const clear = useClearCart()

  if (isLoading) return <CartSkeleton />

  if (isError || !cart) {
    return (
      <EmptyState
        icon={AlertCircle}
        title="Could not load your cart"
        description="Check your connection and try again."
        action={<Button onClick={() => refetch()}>Try again</Button>}
      />
    )
  }

  if (!cart.items.length) {
    return (
      <>
        <PageHeader title="My cart" />
        <EmptyState
          icon={ShoppingBasket}
          title="Your cart is empty"
          description="Browse fresh groceries from local stores and add what you need."
          action={
            <Button asChild>
              <Link to="/shop">Start shopping</Link>
            </Button>
          }
        />
      </>
    )
  }

  return (
    <>
      <PageHeader
        title="My cart"
        description={`${plural(cart.summary.itemCount, 'item')} from ${plural(cart.stores.length, 'store')}`}
        action={
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="outline" size="sm" disabled={clear.isPending}>
                Clear cart
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Clear your cart?</AlertDialogTitle>
                <AlertDialogDescription>All {plural(cart.summary.lineCount, 'product')} will be removed.</AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Keep items</AlertDialogCancel>
                <AlertDialogAction onClick={() => clear.mutate(undefined)}>Clear cart</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        }
      />
      <CheckoutSteps current={0} />

      <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="space-y-4">
          {cart.summary.hasProblems && (
            <Alert variant="destructive">
              <AlertCircle />
              <AlertDescription>Some items need attention. Lower the quantity or remove them to continue.</AlertDescription>
            </Alert>
          )}

          {cart.stores.map((group) => (
            <Card key={group.store._id} className="gap-0 py-0 shadow-none">
              <CardContent className="p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-3">
                  <p className="flex items-center gap-2 font-medium">
                    <Store className="size-4 text-primary" /> {group.store.name}
                  </p>
                  <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
                    <Truck className="size-4" />
                    {group.deliveryCharge === 0
                      ? 'Free delivery'
                      : `Delivery ${formatPrice(group.deliveryCharge)}. Add ${formatPrice(group.freeDeliveryGap)} more for free delivery`}
                  </p>
                </div>
                <div className="divide-y">
                  {group.items.map((line) => (
                    <CartLineItem key={line.product._id} line={line} />
                  ))}
                </div>
                <div className="flex justify-end border-t pt-3 text-sm">
                  <span className="text-muted-foreground">Store total</span>
                  <span className="ml-3 font-semibold tabular-nums">{formatPrice(group.total)}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <OrderSummary summary={cart.summary} storeCount={cart.stores.length}>
          <Button className="w-full" size="lg" disabled={cart.summary.hasProblems} onClick={() => navigate('/dashboard/checkout/address')}>
            Continue to delivery address
          </Button>
          <Button variant="ghost" className="w-full" asChild>
            <Link to="/shop">Continue shopping</Link>
          </Button>
        </OrderSummary>
      </div>
    </>
  )
}

function CartSkeleton() {
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
      <div className="space-y-4">
        <Skeleton className="h-8 w-40" />
        {Array.from({ length: 3 }, (_, i) => (
          <Skeleton key={i} className="h-28 w-full rounded-xl" />
        ))}
      </div>
      <Skeleton className="h-64 rounded-xl" />
    </div>
  )
}
