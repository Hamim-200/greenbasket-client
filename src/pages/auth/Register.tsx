import { useState, type FormEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import { AnimatePresence, motion } from 'motion/react'
import { AlertCircle, Loader2, ShoppingBag, Store, UserPlus } from 'lucide-react'
import { toast } from 'sonner'
import { AuthShell, OrDivider } from '@/components/auth/AuthShell'
import { GOOGLE_ENABLED, GoogleButton } from '@/components/auth/GoogleButton'
import { PasswordChecklist } from '@/components/auth/PasswordChecklist'
import { PasswordInput } from '@/components/auth/PasswordInput'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { useAuth } from '@/hooks/useAuth'
import { redirectAfterLogin } from '@/lib/auth-redirect'
import { getErrorMessage } from '@/lib/errors'
import { isPasswordValid } from '@/lib/password'
import { cn } from '@/lib/utils'
import type { AppUser } from '@/types'

type SignUpRole = 'customer' | 'manager'

const ROLE_OPTIONS: { value: SignUpRole; title: string; text: string; icon: typeof Store }[] = [
  { value: 'customer', title: 'Normal User', text: 'Shop groceries from local stores', icon: ShoppingBag },
  { value: 'manager', title: 'Store Manager', text: 'Sell products from your store', icon: Store },
]

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const URL_RE = /^https?:\/\/\S+$/i

type Errors = Partial<Record<'name' | 'email' | 'image' | 'password' | 'storeName' | 'storeAddress', string>>

export function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const fromState = (location.state as { from?: { pathname?: string; search?: string } } | null)?.from
  const from = fromState?.pathname ? `${fromState.pathname}${fromState.search ?? ''}` : null

  const [form, setForm] = useState({
    name: '',
    email: '',
    image: '',
    password: '',
    role: 'customer' as SignUpRole,
    storeName: '',
    storeAddress: '',
  })
  const [errors, setErrors] = useState<Errors>({})
  const [serverError, setServerError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const isManager = form.role === 'manager'
  const set = (key: keyof typeof form) => (value: string) => setForm((f) => ({ ...f, [key]: value }))

  const validate = (): Errors => {
    const next: Errors = {}
    if (form.name.trim().length < 2) next.name = 'Please enter your full name.'
    if (!EMAIL_RE.test(form.email.trim())) next.email = 'Please enter a valid email address.'
    if (form.image.trim() && !URL_RE.test(form.image.trim())) next.image = 'Photo URL must start with http:// or https://'
    if (!isPasswordValid(form.password)) next.password = 'Password does not meet all the rules below.'
    if (isManager && form.storeName.trim().length < 3) next.storeName = 'Store name must be at least 3 characters.'
    if (isManager && form.storeAddress.trim().length < 5) next.storeAddress = 'Please enter the full store address.'
    return next
  }

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    setServerError('')
    const found = validate()
    setErrors(found)
    if (Object.keys(found).length) return

    setSubmitting(true)
    try {
      const user = await register({
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
        image: form.image.trim(),
        role: form.role,
        storeName: form.storeName.trim(),
        storeAddress: form.storeAddress.trim(),
      })
      if (user.status === 'pending') {
        toast.success('Account created. An admin will review your store soon.')
      } else {
        toast.success(`Welcome to GreenBasket, ${user.name.split(' ')[0]}!`)
      }
      navigate(redirectAfterLogin(user, from), { replace: true })
    } catch (err) {
      setServerError(getErrorMessage(err, 'Registration failed'))
    } finally {
      setSubmitting(false)
    }
  }

  const fieldError = (key: keyof Errors) =>
    errors[key] ? <p className="text-xs font-medium text-destructive">{errors[key]}</p> : null

  return (
    <AuthShell title="Create your account" subtitle="Join as a shopper or open your store on GreenBasket.">
      {serverError && (
        <Alert variant="destructive" className="mb-5">
          <AlertCircle />
          <AlertDescription>{serverError}</AlertDescription>
        </Alert>
      )}

      <form onSubmit={handleSubmit} className="grid gap-5" noValidate>
        <fieldset className="grid gap-2">
          <legend className="mb-2 text-sm font-medium">I want to join as</legend>
          <div className="grid grid-cols-2 gap-3" role="radiogroup">
            {ROLE_OPTIONS.map(({ value, title, text, icon: Icon }) => {
              const active = form.role === value
              return (
                <button
                  key={value}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => set('role')(value)}
                  className={cn(
                    'flex flex-col items-start gap-1 rounded-xl border p-3 text-left transition-all',
                    active ? 'border-primary bg-primary/5 ring-2 ring-primary/20' : 'hover:border-primary/40',
                  )}
                >
                  <Icon className={cn('size-5', active ? 'text-primary' : 'text-muted-foreground')} />
                  <span className="text-sm font-semibold">{title}</span>
                  <span className="text-xs text-muted-foreground">{text}</span>
                </button>
              )
            })}
          </div>
        </fieldset>

        <div className="grid gap-2">
          <Label htmlFor="name">Full name</Label>
          <Input id="name" autoComplete="name" placeholder="Your name" value={form.name} onChange={(e) => set('name')(e.target.value)} aria-invalid={!!errors.name} />
          {fieldError('name')}
        </div>

        <div className="grid gap-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" autoComplete="email" placeholder="you@example.com" value={form.email} onChange={(e) => set('email')(e.target.value)} aria-invalid={!!errors.email} />
          {fieldError('email')}
        </div>

        <div className="grid gap-2">
          <Label htmlFor="image">
            Photo URL <span className="font-normal text-muted-foreground">(optional)</span>
          </Label>
          <Input id="image" type="url" placeholder="https://..." value={form.image} onChange={(e) => set('image')(e.target.value)} aria-invalid={!!errors.image} />
          {fieldError('image')}
        </div>

        <AnimatePresence initial={false}>
          {isManager && (
            <motion.div
              key="store-fields"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden"
            >
              <div className="grid gap-5 rounded-xl border border-dashed border-primary/40 bg-secondary/40 p-4">
                <p className="text-xs text-muted-foreground">
                  Your store is created with your account. An admin approves new store managers before the store
                  appears in the shop.
                </p>
                <div className="grid gap-2">
                  <Label htmlFor="storeName">Store name</Label>
                  <Input id="storeName" placeholder="e.g. Fresh Farm Uttara" value={form.storeName} onChange={(e) => set('storeName')(e.target.value)} aria-invalid={!!errors.storeName} />
                  {fieldError('storeName')}
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="storeAddress">Store address</Label>
                  <Textarea id="storeAddress" rows={2} placeholder="House, road, area, city" value={form.storeAddress} onChange={(e) => set('storeAddress')(e.target.value)} aria-invalid={!!errors.storeAddress} />
                  {fieldError('storeAddress')}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid gap-2">
          <Label htmlFor="password">Password</Label>
          <PasswordInput id="password" autoComplete="new-password" placeholder="Create a password" value={form.password} onChange={(e) => set('password')(e.target.value)} aria-invalid={!!errors.password} />
          {fieldError('password')}
          <PasswordChecklist value={form.password} />
        </div>

        <Button type="submit" size="lg" disabled={submitting || !isPasswordValid(form.password)}>
          {submitting ? <Loader2 className="animate-spin" /> : <UserPlus />}
          {submitting ? 'Creating account...' : 'Register'}
        </Button>
      </form>

      {GOOGLE_ENABLED && !isManager && (
        <>
          <OrDivider />
          <GoogleButton text="signup_with" onSuccess={(user: AppUser) => navigate(redirectAfterLogin(user, from), { replace: true })} />
          <p className="mt-2 text-center text-xs text-muted-foreground">Google sign-up creates a shopper account.</p>
        </>
      )}

      <p className="mt-8 text-center text-sm text-muted-foreground">
        Already have an account?{' '}
        <Link to="/login" state={location.state} className="font-semibold text-primary hover:underline">
          Log in
        </Link>
      </p>
    </AuthShell>
  )
}
