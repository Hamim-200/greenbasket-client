import { useState, type FormEvent } from 'react'
import { Loader2, Mail, ShieldCheck, Store } from 'lucide-react'
import { toast } from 'sonner'
import { PageHeader } from '@/components/dashboard/PageHeader'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useAuth } from '@/hooks/useAuth'
import { api } from '@/lib/api'
import { ROLE_LABEL } from '@/lib/constants'
import { getErrorMessage } from '@/lib/errors'
import { formatDate, getInitials } from '@/lib/format'

const BD_PHONE = /^(\+?880|0)1[3-9]\d{8}$/

// Every role uses this page: name, phone and photo link can be changed
export function Profile() {
  const { user, refreshUser } = useAuth()
  const [name, setName] = useState(user?.name ?? '')
  const [phone, setPhone] = useState(user?.phone ?? '')
  const [image, setImage] = useState(user?.image ?? '')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [saving, setSaving] = useState(false)

  if (!user) return null

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const found: Record<string, string> = {}
    if (name.trim().length < 2) found.name = 'Name must be at least 2 characters'
    if (phone.trim() && !BD_PHONE.test(phone.trim())) found.phone = 'Enter a valid Bangladeshi phone number, e.g. 01712345678'
    if (image.trim() && !URL.canParse(image.trim())) found.image = 'Photo URL must be a valid link'
    setErrors(found)
    if (Object.keys(found).length) return

    setSaving(true)
    try {
      await api.patch('/users/me', { name: name.trim(), phone: phone.trim(), image: image.trim() })
      await refreshUser()
      toast.success('Profile saved')
    } catch (error) {
      toast.error(getErrorMessage(error))
    } finally {
      setSaving(false)
    }
  }

  return (
    <>
      <PageHeader title="Profile" description="Your account details." />
      <div className="grid items-start gap-6 lg:grid-cols-[300px_1fr]">
        <Card className="gap-0 py-0 shadow-none">
          <CardContent className="flex flex-col items-center p-6 text-center">
            <Avatar className="size-20">
              <AvatarImage src={user.image ?? undefined} alt={user.name} />
              <AvatarFallback className="text-xl">{getInitials(user.name)}</AvatarFallback>
            </Avatar>
            <p className="mt-4 text-lg font-semibold">{user.name}</p>
            <p className="flex items-center gap-1.5 text-sm text-muted-foreground"><Mail className="size-3.5" />{user.email}</p>
            <div className="mt-3 flex gap-2">
              <Badge variant="secondary"><ShieldCheck />{ROLE_LABEL[user.role]}</Badge>
              <Badge variant="outline" className="capitalize">{user.status}</Badge>
            </div>
            {user.createdAt && <p className="mt-3 text-xs text-muted-foreground">Member since {formatDate(user.createdAt, false)}</p>}
            {user.store && (
              <div className="mt-5 w-full rounded-lg border bg-muted/40 p-3 text-left text-sm">
                <p className="flex items-center gap-1.5 font-medium"><Store className="size-4 text-primary" />{user.store.name}</p>
                <p className="text-muted-foreground">{user.store.address}</p>
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="gap-0 py-0 shadow-none">
          <CardContent className="p-6">
            <form onSubmit={handleSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
              <div className="grid gap-2">
                <Label htmlFor="p-name">Full name</Label>
                <Input id="p-name" value={name} onChange={(e) => setName(e.target.value)} aria-invalid={Boolean(errors.name)} />
                {errors.name && <p className="text-sm text-destructive">{errors.name}</p>}
              </div>
              <div className="grid gap-2">
                <Label htmlFor="p-phone">Phone number</Label>
                <Input id="p-phone" value={phone} onChange={(e) => setPhone(e.target.value)} inputMode="tel" placeholder="01712345678" aria-invalid={Boolean(errors.phone)} />
                {errors.phone && <p className="text-sm text-destructive">{errors.phone}</p>}
              </div>
              <div className="grid gap-2 sm:col-span-2">
                <Label htmlFor="p-image">Photo URL</Label>
                <Input id="p-image" value={image} onChange={(e) => setImage(e.target.value)} placeholder="https://..." aria-invalid={Boolean(errors.image)} />
                {errors.image && <p className="text-sm text-destructive">{errors.image}</p>}
              </div>
              <div className="grid gap-2 sm:col-span-2">
                <Label htmlFor="p-email">Email</Label>
                <Input id="p-email" value={user.email} disabled />
                <p className="text-xs text-muted-foreground">Email cannot be changed. Contact support if you need a different one.</p>
              </div>
              <div className="sm:col-span-2">
                <Button type="submit" disabled={saving}>
                  {saving && <Loader2 className="animate-spin" />}
                  Save changes
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </>
  )
}
