import { Navigate } from 'react-router'
import { useAuth } from '@/hooks/useAuth'
import { homeFor } from '@/lib/auth-redirect'

// "/dashboard" sends each user to their own overview page
export function DashboardHome() {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />
  return <Navigate to={homeFor(user)} replace />
}
