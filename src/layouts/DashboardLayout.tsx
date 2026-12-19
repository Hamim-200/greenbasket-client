import { Navigate, Outlet, ScrollRestoration, useLocation } from 'react-router'
import { DashboardSidebar } from '@/components/layout/DashboardSidebar'
import { DashboardTopbar } from '@/components/layout/DashboardTopbar'
import { PageLoader } from '@/components/layout/PageLoader'
import { useAuth } from '@/hooks/useAuth'

// Full-width dashboard: fixed sidebar on large screens, drawer on mobile/tablet
export function DashboardLayout() {
  const { user, loading } = useAuth()
  const location = useLocation()

  // While the saved login is being checked, never redirect (keeps users logged in on reload)
  if (loading) return <PageLoader />

  // Not logged in: go to login and come back here afterwards
  if (!user) return <Navigate to="/login" replace state={{ from: location }} />

  return (
    <div className="min-h-svh bg-muted/40">
      <aside className="fixed inset-y-0 left-0 z-50 hidden w-64 lg:block">
        <DashboardSidebar role={user.role} />
      </aside>

      <div className="lg:pl-64">
        <DashboardTopbar user={user} />
        <main className="p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
      <ScrollRestoration />
    </div>
  )
}
