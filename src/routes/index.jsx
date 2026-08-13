/* oxlint-disable react/only-export-components -- Route-level lazy page declarations are not React components. */
import { lazy, Suspense } from 'react'
import { createBrowserRouter, Navigate, Outlet, useLocation } from 'react-router-dom'
import useAuthStore from '../store/authStore'
import { canAccessAdminPath, getRoleForEmail, isStaffRole } from '../utils/adminAccess'

/* Layouts — kept eager so shell renders instantly */
import MainLayout from '../layouts/MainLayout'
import AuthLayout from '../layouts/AuthLayout'
import AdminLayout from '../layouts/AdminLayout'

/* Public pages */
const Home = lazy(() => import('../pages/public/Home'))
const Products = lazy(() => import('../pages/public/Products'))
const ProductDetails = lazy(() => import('../pages/public/ProductDetails'))
const SearchResults = lazy(() => import('../pages/public/SearchResults'))
const Cart = lazy(() => import('../pages/public/Cart'))
const Wishlist = lazy(() => import('../pages/public/Wishlist'))
const About = lazy(() => import('../pages/public/About'))
const Contact = lazy(() => import('../pages/public/Contact'))

/* Auth pages */
const Login = lazy(() => import('../pages/auth/Login'))
const Register = lazy(() => import('../pages/auth/Register'))
const ForgotPassword = lazy(() => import('../pages/auth/ForgotPassword'))

/* Customer pages */
const Profile = lazy(() => import('../pages/customer/Profile'))
const Orders = lazy(() => import('../pages/customer/Orders'))
const OrderDetails = lazy(() => import('../pages/customer/OrderDetails'))
const Addresses = lazy(() => import('../pages/customer/Addresses'))
const Settings = lazy(() => import('../pages/customer/Settings'))

/* Checkout pages */
const Checkout = lazy(() => import('../pages/checkout/Checkout'))
const OrderConfirmation = lazy(() => import('../pages/checkout/OrderConfirmation'))

/* Admin pages */
const AdminDashboard = lazy(() => import('../pages/admin/dashboard/Dashboard'))
const AdminProducts = lazy(() => import('../pages/admin/products/Products'))
const AddProduct = lazy(() => import('../pages/admin/products/AddProduct'))
const EditProduct = lazy(() => import('../pages/admin/products/EditProduct'))
const AdminOrders = lazy(() => import('../pages/admin/orders/Orders'))
const AdminOrderDetail = lazy(() => import('../pages/admin/orders/OrderDetail'))
const AdminCustomers = lazy(() => import('../pages/admin/customers/Customers'))
const AdminCustomerDetail = lazy(() => import('../pages/admin/customers/CustomerDetail'))
const AdminCategories = lazy(() => import('../pages/admin/products/Categories'))
const AdminInventory = lazy(() => import('../pages/admin/inventory/Inventory'))
const AdminEmployees = lazy(() => import('../pages/admin/employees/Employees'))
const AddEmployee = lazy(() => import('../pages/admin/employees/AddEmployee'))
const EditEmployee = lazy(() => import('../pages/admin/employees/EditEmployee'))
const AdminSales = lazy(() => import('../pages/admin/sales/Sales'))
const AdminReports = lazy(() => import('../pages/admin/reports/Reports'))
const AdminPromotions = lazy(() => import('../pages/admin/promotions/Promotions'))
const AdminSettings = lazy(() => import('../pages/admin/settings/Settings'))
const AdminStoreSettings = lazy(() => import('../pages/admin/settings/StoreSettings'))
const AdminUsersSettings = lazy(() => import('../pages/admin/settings/UsersSettings'))
const AdminRolesSettings = lazy(() => import('../pages/admin/settings/RolesSettings'))

/* 404 page */
const NotFound = lazy(() => import('../pages/public/NotFound'))

const spinnerFallback = (
  <div className="flex min-h-[60vh] items-center justify-center">
    <div className="size-8 animate-spin rounded-full border-4 border-neutral-200 border-t-brand-700" />
  </div>
)

function ProtectedRoute() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated)
  const location = useLocation()
  if (!isAuthenticated) return <Navigate to="/login" state={{ from: location }} replace />
  return <Outlet />
}

function AdminRoute() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated)
  const user = useAuthStore((s) => s.user)
  const location = useLocation()
  if (!isAuthenticated) return <Navigate to="/login" state={{ from: location }} replace />
  const role = user?.role || getRoleForEmail(user?.email)
  if (!isStaffRole(role) || !canAccessAdminPath(role, location.pathname)) {
    return <Navigate to="/" replace />
  }
  return <Outlet />
}

const router = createBrowserRouter([
  /* ── Public + Customer + Checkout (MainLayout) ──────────────────── */
  {
    element: <MainLayout />,
    children: [
      /* Public */
      { index: true, element: <Home /> },
      { path: 'products', element: <Products /> },
      { path: 'products/:id', element: <ProductDetails /> },
      { path: 'search', element: <SearchResults /> },
      { path: 'about', element: <About /> },
      { path: 'contact', element: <Contact /> },

      /* Cart & Wishlist */
      { path: 'cart', element: <Cart /> },
      { path: 'wishlist', element: <Wishlist /> },

      /* Customer (authenticated) */
      {
        element: <ProtectedRoute />,
        children: [
          { path: 'profile', element: <Profile /> },
          { path: 'orders', element: <Orders /> },
          { path: 'orders/:id', element: <OrderDetails /> },
          { path: 'addresses', element: <Addresses /> },
          { path: 'settings', element: <Settings /> },
          { path: 'checkout', element: <Checkout /> },
          { path: 'order-confirmation', element: <OrderConfirmation /> },
        ],
      },

      /* 404 */
      { path: '*', element: <NotFound /> },
    ],
  },

  /* ── Auth (AuthLayout) ──────────────────────────────────────────── */
  {
    element: (
      <Suspense fallback={spinnerFallback}>
        <AuthLayout />
      </Suspense>
    ),
    children: [
      { path: 'login', element: <Login /> },
      { path: 'register', element: <Register /> },
      { path: 'forgot-password', element: <ForgotPassword /> },
    ],
  },

  /* ── Admin (AdminLayout) ────────────────────────────────────────── */
  {
    path: 'admin',
    element: (
      <Suspense fallback={spinnerFallback}>
        <AdminRoute />
      </Suspense>
    ),
    children: [
      {
        element: <AdminLayout />,
        children: [
          { index: true, element: <AdminDashboard /> },
          { path: 'products', element: <AdminProducts /> },
          { path: 'products/add', element: <AddProduct /> },
          { path: 'products/:id/edit', element: <EditProduct /> },
          { path: 'products/categories', element: <AdminCategories /> },
          { path: 'categories', element: <AdminCategories /> },
          { path: 'inventory', element: <AdminInventory /> },
          { path: 'orders', element: <AdminOrders /> },
          { path: 'orders/:id', element: <AdminOrderDetail /> },
          { path: 'customers', element: <AdminCustomers /> },
          { path: 'customers/:id', element: <AdminCustomerDetail /> },
          { path: 'employees', element: <AdminEmployees /> },
          { path: 'employees/add', element: <AddEmployee /> },
          { path: 'employees/:id/edit', element: <EditEmployee /> },
          { path: 'sales', element: <AdminSales /> },
          { path: 'reports', element: <AdminReports /> },
          { path: 'promotions', element: <AdminPromotions /> },
          { path: 'settings', element: <AdminSettings /> },
          { path: 'settings/store', element: <AdminStoreSettings /> },
          { path: 'settings/users', element: <AdminUsersSettings /> },
          { path: 'settings/roles', element: <AdminRolesSettings /> },
        ],
      },
    ],
  },
])

export default router
