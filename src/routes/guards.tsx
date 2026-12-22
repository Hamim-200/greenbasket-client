import type { ReactNode } from 'react'
import { useEffect } from 'react'
import { Navigate, useLocation } from 'react-router'
import { toast } from 'sonner'
import { PageLoader } from '@/components/layout/PageLoader'
import { useAuth } from '@/hooks/useAuth'
import { homeFor, redirectAfterLogin } from '@/lib/auth-redirect'
import type { Role } from '@/types'

// Client guards are only for a smooth experience.
// The server checks every rule again on each request.

// Logged-in users do not need /login or /register. Right after logging in,
// this also sends them back to the page they wanted (state.from).
export function GuestRoute({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth()
  const location = useLocation()
  if (loading) return <PageLoader />
  if (user) {
    const from = (location.state as { from?: { pathname?: string; search?: string } } | null)?.from
    const target = from?.pathname ? `${from.pathname}${from.search ?? ''}` : null
    return <Navigate to={redirectAfterLogin(user, target)} replace />
  }
  return children
}

// Any logged-in user (e.g. Product Details). Visitors go to Login and come back.
export function PrivateRoute({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth()
  const location = useLocation()
  if (loading) return <PageLoader />
  if (!user) return <Navigate to="/login" replace state={{ from: location }} />
  return children
}

// Only these roles may open the page. Pending managers go to the approval page.
export function RoleRoute({ roles, children }: { roles: Role[]; children: ReactNode }) {
  const { user, loading } = useAuth()
  const location = useLocation()
  const allowed = Boolean(user && roles.includes(user.role))
  const pending = user?.role === 'manager' && user.status === 'pending'

  useEffect(() => {
    if (user && !allowed) toast.error('That page is not available for your account.', { id: 'role-denied' })
  }, [user, allowed])

  if (loading) return <PageLoader />
  if (!user) return <Navigate to="/login" replace state={{ from: location }} />
  if (!allowed) return <Navigate to={homeFor(user)} replace />
  if (pending) return <Navigate to="/dashboard/pending" replace />
  return children
}
