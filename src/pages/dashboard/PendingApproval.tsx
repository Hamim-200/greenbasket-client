import { Navigate } from 'react-router'
import { motion } from 'motion/react'
import { Hourglass, Mail, RefreshCw, Store } from 'lucide-react'
import { toast } from 'sonner'
import { useState } from 'react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { useAuth } from '@/hooks/useAuth'
import { homeFor } from '@/lib/auth-redirect'
import { SUPPORT } from '@/lib/constants'

// Shown to store managers until an admin activates them (decision D2)
export function PendingApproval() {
  const { user, refreshUser } = useAuth()
  const [checking, setChecking] = useState(false)

  if (!user) return null
  if (user.role !== 'manager' || user.status !== 'pending') return <Navigate to={homeFor(user)} replace />

  const checkAgain = async () => {
    setChecking(true)
    try {
      const fresh = await refreshUser()
      if (fresh?.status === 'active') toast.success('You are approved! Welcome to your dashboard.')
      else toast.info('Still waiting for approval. Please check again later.')
    } catch {
      toast.error('Could not check right now. Please try again.')
    } finally {
      setChecking(false)
    }
  }

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-2xl">
      <Card>
        <CardContent className="p-8 text-center">
          <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-warning/15 text-warning">
            <Hourglass className="size-8" />
          </span>
          <h1 className="mt-5 font-heading text-2xl font-bold">Your store is waiting for approval</h1>
          <p className="mx-auto mt-2 max-w-md text-muted-foreground">
            Thanks for joining GreenBasket, {user.name.split(' ')[0]}. An admin checks every new store manager. Once you
            are approved you can add products and receive orders.
          </p>

          {user.store && (
            <div className="mx-auto mt-6 flex max-w-sm items-start gap-3 rounded-xl border bg-muted/40 p-4 text-left">
              <Store className="mt-0.5 size-5 text-primary" />
              <div>
                <p className="font-semibold">{user.store.name}</p>
                <p className="text-sm text-muted-foreground">{user.store.address}</p>
                <Badge variant="outline" className="mt-2">
                  Hidden from the shop until approved
                </Badge>
              </div>
            </div>
          )}

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button onClick={checkAgain} disabled={checking}>
              <RefreshCw className={checking ? 'animate-spin' : ''} /> Check status
            </Button>
            <Button variant="outline" asChild>
              <a href={`mailto:${SUPPORT.email}`}>
                <Mail /> Contact support
              </a>
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
