import { useState, type FormEvent } from 'react'
import { Link, Navigate, useNavigate } from 'react-router'
import { ArrowLeft, MapPin } from 'lucide-react'
import { CheckoutSteps } from '@/components/cart/CheckoutSteps'
import { OrderSummary } from '@/components/cart/OrderSummary'
import { PageHeader } from '@/components/dashboard/PageHeader'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Skeleton } from '@/components/ui/skeleton'
import { Textarea } from '@/components/ui/textarea'
import { useAuth } from '@/hooks/useAuth'
import { useCart } from '@/hooks/useCart'
import { loadDelivery, saveDelivery } from '@/lib/checkout-draft'
import type { DeliveryInfo } from '@/types/order'

// Same rules as the server (validations/order.validation.js)
const BD_PHONE = /^(\+?880|0)1[3-9]\d{8}$/

function validate(values: DeliveryInfo) {
  const errors: Partial<Record<keyof DeliveryInfo, string>> = {}
  if (values.name.trim().length < 2) errors.name = "Please enter the receiver's name"
  if (!BD_PHONE.test(values.phone.trim())) errors.phone = 'Enter a valid Bangladeshi phone number, e.g. 01712345678'
  if (values.address.trim().length < 10) errors.address = 'Please enter the full delivery address'
  if ((values.note ?? '').length > 200) errors.note = 'Keep the note under 200 characters'
  return errors
}

export function DeliveryAddress() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const { data: cart, isLoading } = useCart()
  const [values, setValues] = useState<DeliveryInfo>(
    () => loadDelivery() ?? { name: user?.name ?? '', phone: user?.phone ?? '', address: '', note: '' },
  )
  const [errors, setErrors] = useState<ReturnType<typeof validate>>({})

  if (isLoading) return <Skeleton className="h-96 w-full rounded-xl" />
  if (!cart?.items.length) return <Navigate to="/dashboard/cart" replace />

  const set = (key: keyof DeliveryInfo) => (e: { target: { value: string } }) => {
    setValues((v) => ({ ...v, [key]: e.target.value }))
    setErrors((err) => ({ ...err, [key]: undefined }))
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length) return
    saveDelivery({
      name: values.name.trim(),
      phone: values.phone.trim(),
      address: values.address.trim(),
      note: values.note?.trim() ?? '',
    })
    navigate('/dashboard/checkout')
  }

  return (
    <>
      <PageHeader title="Delivery address" description="Where should we bring your groceries?" />
      <CheckoutSteps current={1} />

      <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
        <Card className="gap-0 py-0 shadow-none">
          <CardContent className="p-4 sm:p-6">
            <form id="address-form" onSubmit={handleSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
              <Field id="name" label="Receiver's name" error={errors.name}>
                <Input id="name" value={values.name} onChange={set('name')} autoComplete="name" aria-invalid={Boolean(errors.name)} />
              </Field>
              <Field id="phone" label="Phone number" error={errors.phone}>
                <Input
                  id="phone"
                  value={values.phone}
                  onChange={set('phone')}
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="01712345678"
                  aria-invalid={Boolean(errors.phone)}
                />
              </Field>
              <Field id="address" label="Full address" error={errors.address} className="sm:col-span-2">
                <Textarea
                  id="address"
                  value={values.address}
                  onChange={set('address')}
                  rows={3}
                  autoComplete="street-address"
                  placeholder="House, road, area, city"
                  aria-invalid={Boolean(errors.address)}
                />
              </Field>
              <Field id="note" label="Note for the rider (optional)" error={errors.note} className="sm:col-span-2">
                <Input id="note" value={values.note} onChange={set('note')} placeholder="e.g. Call when you reach the gate" />
              </Field>
            </form>
            <p className="mt-5 flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="size-4" /> Every store in your cart delivers to this address.
            </p>
          </CardContent>
        </Card>

        <OrderSummary summary={cart.summary} storeCount={cart.stores.length}>
          <Button type="submit" form="address-form" className="w-full" size="lg">
            Continue to review
          </Button>
          <Button variant="ghost" className="w-full" asChild>
            <Link to="/dashboard/cart">
              <ArrowLeft /> Back to cart
            </Link>
          </Button>
        </OrderSummary>
      </div>
    </>
  )
}

interface FieldProps {
  id: string
  label: string
  error?: string
  className?: string
  children: React.ReactNode
}

function Field({ id, label, error, className, children }: FieldProps) {
  return (
    <div className={`grid gap-2 ${className ?? ''}`}>
      <Label htmlFor={id}>{label}</Label>
      {children}
      {error && <p className="text-sm text-destructive">{error}</p>}
    </div>
  )
}
