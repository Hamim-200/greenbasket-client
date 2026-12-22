import type { ReactNode } from 'react'
import { createBrowserRouter } from 'react-router'
import { MainLayout } from '@/layouts/MainLayout'
import { DashboardLayout } from '@/layouts/DashboardLayout'
import { PagePlaceholder } from '@/components/shared/PagePlaceholder'
import { DashboardHome } from '@/pages/dashboard/DashboardHome'
import { PendingApproval } from '@/pages/dashboard/PendingApproval'
import { ForgotPassword } from '@/pages/auth/ForgotPassword'
import { Login } from '@/pages/auth/Login'
import { Register } from '@/pages/auth/Register'
import { GuestRoute, PrivateRoute, RoleRoute } from '@/routes/guards'
import { Home } from '@/pages/public/Home'
import { ProductDetails } from '@/pages/public/ProductDetails'
import { Shop } from '@/pages/public/Shop'
import type { Role } from '@/types'
import { ErrorPage } from '@/pages/errors/ErrorPage'
import { NotFound } from '@/pages/errors/NotFound'

// Every route of GreenBasket (see PROJECT_ANALYSIS.md section 16).
// <PagePlaceholder> elements are swapped for real pages phase by phase.
// DashboardLayout itself requires a login. RoleRoute limits a page to roles.

const only = (roles: Role[], element: ReactNode) => <RoleRoute roles={roles}>{element}</RoleRoute>
const CUSTOMER: Role[] = ['customer']
const MANAGER: Role[] = ['manager']
const ADMIN: Role[] = ['admin']
export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <Home /> },
      { path: 'shop', element: <Shop /> },
      { path: 'products/:id', element: <PrivateRoute><ProductDetails /></PrivateRoute> },
      { path: 'login', element: <GuestRoute><Login /></GuestRoute> },
      { path: 'register', element: <GuestRoute><Register /></GuestRoute> },
      { path: 'forgot-password', element: <ForgotPassword /> },
      { path: 'payment/success', element: <PagePlaceholder title="Payment successful" phase="Phase 10" /> },
      { path: 'payment/fail', element: <PagePlaceholder title="Payment failed" phase="Phase 10" /> },
      { path: 'payment/cancel', element: <PagePlaceholder title="Payment cancelled" phase="Phase 10" /> },
      { path: '*', element: <NotFound /> },
    ],
  },
  {
    path: '/dashboard',
    element: <DashboardLayout />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <DashboardHome /> },
      { path: 'profile', element: <PagePlaceholder title="Profile" phase="Phase 8-10" /> },

      // Customer
      { path: 'customer', element: only(CUSTOMER, <PagePlaceholder title="Customer overview" phase="Phase 10" />) },
      { path: 'cart', element: only(CUSTOMER, <PagePlaceholder title="My cart" phase="Phase 10" />) },
      { path: 'checkout/address', element: only(CUSTOMER, <PagePlaceholder title="Delivery address" phase="Phase 10" />) },
      { path: 'checkout', element: only(CUSTOMER, <PagePlaceholder title="Checkout" phase="Phase 10" />) },
      { path: 'orders', element: only(CUSTOMER, <PagePlaceholder title="My orders" phase="Phase 10" />) },

      // Store Manager
      { path: 'manager', element: only(MANAGER, <PagePlaceholder title="Manager overview" phase="Phase 9" />) },
      { path: 'my-store', element: only(MANAGER, <PagePlaceholder title="My store" phase="Phase 9" />) },
      { path: 'add-product', element: only(MANAGER, <PagePlaceholder title="Add product" phase="Phase 9" />) },
      { path: 'edit-product/:id', element: only(MANAGER, <PagePlaceholder title="Edit product" phase="Phase 9" />) },
      { path: 'manage-orders', element: only(MANAGER, <PagePlaceholder title="Manage orders" phase="Phase 9" />) },
      { path: 'pending', element: <PendingApproval /> },

      // Admin
      { path: 'admin', element: only(ADMIN, <PagePlaceholder title="Admin overview" phase="Phase 8" />) },
      { path: 'managers', element: only(ADMIN, <PagePlaceholder title="Store managers" phase="Phase 8" />) },
      { path: 'transactions', element: only(ADMIN, <PagePlaceholder title="Transactions" phase="Phase 8" />) },

      { path: '*', element: <NotFound /> },
    ],
  },
])
