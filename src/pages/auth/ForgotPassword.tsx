import { useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import { motion } from 'motion/react'
import { ArrowLeft, Clock, KeyRound, Mail, MapPin, Phone, Send } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { SUPPORT } from '@/lib/constants'

const CONTACTS = [
  { icon: Mail, label: 'Email', value: SUPPORT.email, href: `mailto:${SUPPORT.email}` },
  { icon: Phone, label: 'Phone', value: SUPPORT.phone, href: `tel:${SUPPORT.phone.replace(/[^+\d]/g, '')}` },
  { icon: Clock, label: 'Hours', value: SUPPORT.hours },
  { icon: MapPin, label: 'Office', value: SUPPORT.address },
]

// "Forgot Password?" opens this Contact Support page (decision D12).
// The form opens the user's email app with a ready message; no email service is used.
export function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return toast.error('Please enter the email you registered with.')
    const subject = encodeURIComponent('Password help for my GreenBasket account')
    const body = encodeURIComponent(
      `Hello GreenBasket support,\n\nI need help resetting the password for my account: ${email.trim()}\n\n${message.trim()}\n`,
    )
    window.location.href = `mailto:${SUPPORT.email}?subject=${subject}&body=${body}`
    toast.success('Your email app is opening with a ready message.')
  }

  return (
    <section className="container-gb py-10 md:py-16">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="mx-auto max-w-4xl"
      >
        <Link to="/login" className="mb-6 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">
          <ArrowLeft className="size-4" /> Back to login
        </Link>

        <div className="grid gap-8 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <span className="flex size-12 items-center justify-center rounded-xl bg-secondary text-primary">
              <KeyRound className="size-6" />
            </span>
            <h1 className="mt-4 font-heading text-3xl font-bold">Forgot your password?</h1>
            <p className="mt-2 text-muted-foreground">
              Our support team can reset it for you. Contact us from the email you registered with, and we will help
              you get back into your account.
            </p>

            <ul className="mt-6 grid gap-3">
              {CONTACTS.map(({ icon: Icon, label, value, href }) => (
                <li key={label} className="flex items-start gap-3 text-sm">
                  <Icon className="mt-0.5 size-4 shrink-0 text-primary" />
                  <span>
                    <span className="block text-xs text-muted-foreground">{label}</span>
                    {href ? (
                      <a href={href} className="font-medium hover:text-primary">
                        {value}
                      </a>
                    ) : (
                      <span className="font-medium">{value}</span>
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <Card className="lg:col-span-3">
            <CardContent className="p-6">
              <h2 className="font-heading text-lg font-semibold">Send us a message</h2>
              <p className="mb-5 text-sm text-muted-foreground">We usually reply within a few hours.</p>
              <form onSubmit={handleSubmit} className="grid gap-4" noValidate>
                <div className="grid gap-2">
                  <Label htmlFor="support-email">Your account email</Label>
                  <Input id="support-email" type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="support-message">
                    Message <span className="font-normal text-muted-foreground">(optional)</span>
                  </Label>
                  <Textarea id="support-message" rows={4} placeholder="Anything that helps us find your account" value={message} onChange={(e) => setMessage(e.target.value)} />
                </div>
                <Button type="submit">
                  <Send /> Contact support
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </motion.div>
    </section>
  )
}
