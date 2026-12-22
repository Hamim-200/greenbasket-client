import type { ReactNode } from 'react'
import { createBrowserRouter } from 'react-router'
import { MainLayout } from '@/layouts/MainLayout'
import { DashboardLayout } from '@/layouts/DashboardLayout'
import { DashboardHome } from '@/pages/dashboard/DashboardHome'
import { PendingApproval } from '@/pages/dashboard/PendingApproval'
import { Profile } from '@/pages/dashboard/Profile'
import { AdminOverview } from '@/pages/admin/AdminOverview'
import { ManageManagers } from '@/pages/admin/ManageManagers'
import { Transactions } from '@/pages/admin/Transactions'
import { AddProduct } from '@/pages/manager/AddProduct'
import { EditProduct } from '@/pages/manager/EditProduct'
import { ManageOrders } from '@/pages/manager/ManageOrders'
import { ManagerOverview } from '@/pages/manager/ManagerOverview'
import { MyStore } from '@/pages/manager/MyStore'
import { Cart } from '@/pages/customer/Cart'
import { Checkout } from '@/pages/customer/Checkout'
import { CustomerOverview } from '@/pages/customer/CustomerOverview'
import { DeliveryAddress } from '@/pages/customer/DeliveryAddress'
import { MyOrders } from '@/pages/customer/MyOrders'
import { ForgotPassword } from '@/pages/auth/ForgotPassword'
import { Login } from '@/pages/auth/Login'
import { Register } from '@/pages/auth/Register'
import { GuestRoute, PrivateRoute, RoleRoute } from '@/routes/guards'
import { Home } from '@/pages/public/Home'
import { ProductDetails } from '@/pages/public/ProductDetails'
import { Shop } from '@/pages/public/Shop'
import { PaymentCancel } from '@/pages/payment/PaymentCancel'
import { PaymentFail } from '@/pages/payment/PaymentFail'
import { PaymentSuccess } from '@/pages/payment/PaymentSuccess'
import type { Role } from '@/types'
import { ErrorPage } from '@/pages/errors/ErrorPage'
import { NotFound } from '@/pages/errors/NotFound'

// Every route of GreenBasket (see PROJECT_ANALYSIS.md section 16).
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
      { path: 'payment/success', element: only(CUSTOMER, <PaymentSuccess />) },
      { path: 'payment/fail', element: only(CUSTOMER, <PaymentFail />) },
      { path: 'payment/cancel', element: only(CUSTOMER, <PaymentCancel />) },
      { path: '*', element: <NotFound /> },
    ],
  },
  {
    path: '/dashboard',
    element: <DashboardLayout />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <DashboardHome /> },
      { path: 'profile', element: <Profile /> },

      // Customer
      { path: 'customer', element: only(CUSTOMER, <CustomerOverview />) },
      { path: 'cart', element: only(CUSTOMER, <Cart />) },
      { path: 'checkout/address', element: only(CUSTOMER, <DeliveryAddress />) },
      { path: 'checkout', element: only(CUSTOMER, <Checkout />) },
      { path: 'orders', element: only(CUSTOMER, <MyOrders />) },

      // Store Manager
      { path: 'manager', element: only(MANAGER, <ManagerOverview />) },
      { path: 'my-store', element: only(MANAGER, <MyStore />) },
      { path: 'add-product', element: only(MANAGER, <AddProduct />) },
      { path: 'edit-product/:id', element: only(MANAGER, <EditProduct />) },
      { path: 'manage-orders', element: only(MANAGER, <ManageOrders />) },
      { path: 'pending', element: <PendingApproval /> },

      // Admin
      { path: 'admin', element: only(ADMIN, <AdminOverview />) },
      { path: 'managers', element: only(ADMIN, <ManageManagers />) },
      { path: 'transactions', element: only(ADMIN, <Transactions />) },

      { path: '*', element: <NotFound /> },
    ],
  },
])
