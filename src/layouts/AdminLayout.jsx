import { useState, useEffect, Suspense } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import {
  ChevronLeft,
  LayoutDashboard,
  Package,
  Tags,
  Boxes,
  ShoppingCart,
  Users,
  UserCog,
  TrendingUp,
  FileBarChart,
  Megaphone,
  Settings,
  Menu,
  X,
  Bell,
  User,
  LogOut,
  AlertTriangle,
  Package as PackageIcon,
  Smartphone,
} from 'lucide-react'
import adminOrders from '../data/adminOrders'
import adminProducts from '../data/adminProducts'
import useAuthStore from '../store/authStore'
import useAdminNotificationStore from '../store/adminNotificationStore'
import { canAccessAdminModule, getRoleForEmail } from '../utils/adminAccess'

const pendingOrders = adminOrders.filter((o) => o.status === 'processing').length
const lowStockProducts = adminProducts.filter((p) => p.stock <= 5).length

const navItems = [
  { to: '/admin', label: 'Dashboard', module: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/products', label: 'Products', module: 'Products', icon: Package, badge: lowStockProducts > 0 ? lowStockProducts : null, badgeStyle: { background: '#FBB91E' } },
  { to: '/admin/categories', label: 'Categories', module: 'Categories', icon: Tags },
  { to: '/admin/inventory', label: 'Inventory', module: 'Inventory', icon: Boxes },
  { to: '/admin/orders', label: 'Orders', module: 'Orders', icon: ShoppingCart, badge: pendingOrders > 0 ? pendingOrders : null, badgeStyle: { background: '#064BD4' } },
  { to: '/admin/customers', label: 'Customers', module: 'Customers', icon: Users },
  { to: '/admin/employees', label: 'Employees', module: 'Employees', icon: UserCog },
  { to: '/admin/sales', label: 'Sales', module: 'Sales', icon: TrendingUp },
  { to: '/admin/reports', label: 'Reports', module: 'Reports', icon: FileBarChart },
  { to: '/admin/promotions', label: 'Promotions', module: 'Promotions', icon: Megaphone },
  { to: '/admin/settings', label: 'Settings', module: 'Settings', icon: Settings },
]

const pageTitles = {
  '/admin': 'Dashboard',
  '/admin/products': 'Products',
  '/admin/products/add': 'Add Product',
  '/admin/products/categories': 'Categories',
  '/admin/categories': 'Categories',
  '/admin/inventory': 'Inventory',
  '/admin/orders': 'Orders',
  '/admin/customers': 'Customers',
  '/admin/employees': 'Employees',
  '/admin/employees/add': 'Add Employee',
  '/admin/sales': 'Sales',
  '/admin/reports': 'Reports',
  '/admin/promotions': 'Promotions',
  '/admin/settings': 'Settings',
  '/admin/settings/store': 'Store Settings',
  '/admin/settings/users': 'Users & Accounts',
  '/admin/settings/roles': 'Roles & Permissions',
}

function getPageTitle(pathname) {
  if (pageTitles[pathname]) return pageTitles[pathname]
  if (/^\/admin\/products\/\d+\/edit$/.test(pathname)) return 'Edit Product'
  if (/^\/admin\/employees\/\d+\/edit$/.test(pathname)) return 'Edit Employee'
  for (const [path, title] of Object.entries(pageTitles)) {
    if (path !== '/admin' && pathname.startsWith(path)) return title
  }
  return 'Admin'
}

const notifIconStyle = {
  order:  { background: '#E8F1FF', color: '#0864E5' },
  stock:  { background: '#FFF7DD', color: '#FBB91E' },
  system: { background: '#F5F7FA', color: '#9FAEC1' },
}

function AdminLayout() {
  const location = useLocation()
  const navigate = useNavigate()
  const logout = useAuthStore((state) => state.logout)
  const user = useAuthStore((state) => state.user)
  const notifications = useAdminNotificationStore((state) => state.notifications)
  const markAsRead = useAdminNotificationStore((state) => state.markAsRead)
  const markAllAsRead = useAdminNotificationStore((state) => state.markAllAsRead)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const unreadCount = notifications.filter((notification) => notification.unread).length
  const role = user?.role || getRoleForEmail(user?.email)
  const visibleNavItems = navItems.filter((item) => canAccessAdminModule(role, item.module))

  useEffect(() => { setSidebarOpen(false) }, [location.pathname])

  const handleNotificationClick = (id) => markAsRead(id)

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div
      className="flex min-h-dvh"
      style={{ background: '#F5F7FA' }}
      onClick={() => { setUserMenuOpen(false); setNotificationsOpen(false) }}
    >
      {/* Mobile backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 md:hidden"
          style={{ background: 'rgba(2,18,52,0.55)' }}
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        data-testid="admin-sidebar"
        className={`
          fixed inset-y-0 left-0 z-40 flex w-64 shrink-0 flex-col bg-white
          border-r border-neutral-100
          transition-transform duration-300 ease-in-out
          md:sticky md:top-0 md:h-dvh md:z-50 md:translate-x-0 md:visible
          ${sidebarOpen ? 'translate-x-0 visible' : '-translate-x-full invisible'}
        `}
      >
        {/* Logo */}
        <div className="flex items-center gap-2 border-b border-neutral-100 px-6 py-5">
          <Smartphone className="size-5" style={{ color: '#064BD4' }} aria-hidden="true" />
          <div>
            <p className="text-sm font-bold leading-tight" style={{ color: '#021234' }}>AP Store</p>
            <p className="text-xs" style={{ color: '#9FAEC1' }}>Admin Panel</p>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 space-y-1 px-3 py-4" aria-label="Admin navigation">
          {visibleNavItems.map(({ to, label, icon: Icon, end, badge, badgeStyle }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) => `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                isActive ? '' : 'hover:bg-[#EDF3FC]'
              }`}
              style={({ isActive }) => isActive
                ? { background: '#064BD4', color: '#fff' }
                : { color: '#5A6470' }
              }
              onClick={() => setSidebarOpen(false)}
            >
              <Icon className="size-4 shrink-0" aria-hidden="true" />
              <span className="flex-1">{label}</span>
              {badge != null && (
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[10px] font-bold text-white" style={badgeStyle}>
                  {badge}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Back to store */}
        <div className="border-t border-neutral-100 px-3 py-4">
          <Link
            to="/"
            className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors"
            style={{ color: '#5A6470' }}
            onClick={() => setSidebarOpen(false)}
          >
            <ChevronLeft className="size-4" aria-hidden="true" />
            Back to Store
          </Link>
        </div>
      </aside>

      {/* Main */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top bar */}
        <header className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-neutral-100 bg-white px-6 py-4">
          <div className="flex items-center gap-4">
            <button
              type="button"
              className="md:hidden flex size-10 items-center justify-center rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2"
              style={{ color: '#5A6470' }}
              onClick={() => setSidebarOpen(true)}
              aria-label="Open sidebar"
              aria-expanded={sidebarOpen}
            >
              {sidebarOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
            <h1 className="text-lg font-semibold" style={{ color: '#021234' }}>{getPageTitle(location.pathname)}</h1>
          </div>

          <div className="flex items-center gap-3">
            {/* Notifications */}
            <div className="relative">
              <button
                type="button"
                className="relative flex size-10 items-center justify-center rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2"
                style={{ color: '#5A6470' }}
                onClick={(e) => { e.stopPropagation(); setNotificationsOpen(!notificationsOpen); setUserMenuOpen(false) }}
                aria-label="Notifications"
                aria-expanded={notificationsOpen}
              >
                <Bell className="size-5" aria-hidden="true" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[10px] font-bold text-white" style={{ background: '#EF4444' }}>
                    {unreadCount > 9 ? '9+' : unreadCount}
                  </span>
                )}
              </button>

              {notificationsOpen && (
                <div className="absolute right-0 mt-2 w-80 rounded-2xl border border-neutral-100 bg-white shadow-lg py-2">
                  <div className="flex items-center justify-between border-b border-neutral-100 px-4 py-3">
                    <h3 className="font-semibold" style={{ color: '#021234' }}>Notifications</h3>
                    {unreadCount > 0 && (
                      <button
                        type="button"
                        onClick={(e) => { e.stopPropagation(); markAllAsRead() }}
                        className="text-xs font-medium"
                        style={{ color: '#064BD4' }}
                      >
                        Mark all read
                      </button>
                    )}
                  </div>
                  <div className="max-h-96 overflow-y-auto">
                    {notifications.map((notif) => (
                      <button
                        key={notif.id}
                        type="button"
                        onClick={(e) => { e.stopPropagation(); handleNotificationClick(notif.id) }}
                        className="w-full px-4 py-3 text-left transition-colors hover:bg-neutral-25"
                        style={notif.unread ? { background: '#EDF3FC' } : {}}
                      >
                        <div className="flex items-start gap-3">
                          <div className="flex size-8 shrink-0 items-center justify-center rounded-xl" style={notifIconStyle[notif.type] || notifIconStyle.system}>
                            {notif.type === 'order' && <PackageIcon className="size-4" />}
                            {notif.type === 'stock' && <AlertTriangle className="size-4" />}
                            {notif.type === 'system' && <Settings className="size-4" />}
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-medium" style={{ color: notif.unread ? '#021234' : '#35373F' }}>{notif.title}</p>
                            <p className="text-xs truncate" style={{ color: '#9FAEC1' }}>{notif.message}</p>
                            <p className="mt-0.5 text-xs" style={{ color: '#A8B0BA' }}>{notif.time}</p>
                          </div>
                          {notif.unread && <span className="size-2 rounded-full mt-1" style={{ background: '#064BD4' }} />}
                        </div>
                      </button>
                    ))}
                  </div>
                  {notifications.length === 0 && (
                    <p className="px-4 py-6 text-center text-sm" style={{ color: '#9FAEC1' }}>No notifications</p>
                  )}
                </div>
              )}
            </div>

            {/* User menu */}
            <div className="relative">
              <button
                type="button"
                className="flex items-center gap-2 rounded-xl px-3 py-2 transition-colors focus-visible:outline-none focus-visible:ring-2"
                onClick={(e) => { e.stopPropagation(); setUserMenuOpen(!userMenuOpen); setNotificationsOpen(false) }}
                aria-label="User menu"
                aria-expanded={userMenuOpen}
              >
                <div className="flex size-8 items-center justify-center rounded-full" style={{ background: '#EDF3FC', color: '#064BD4' }}>
                  <User className="size-4" aria-hidden="true" />
                </div>
                <span className="hidden sm:block text-sm font-medium" style={{ color: '#021234' }}>{user?.name || 'Admin User'}</span>
              </button>

              {userMenuOpen && (
                <div className="absolute right-0 mt-2 w-48 rounded-2xl border border-neutral-100 bg-white shadow-lg py-2">
                  <div className="px-4 py-3 border-b border-neutral-100">
                    <p className="text-sm font-semibold" style={{ color: '#021234' }}>{user?.name || 'Admin User'}</p>
                    <p className="text-xs" style={{ color: '#9FAEC1' }}>{user?.email || 'admin@apstore.com'}</p>
                  </div>
                  {canAccessAdminModule(role, 'Settings') && (
                    <>
                      <Link to="/admin/settings/users" className="flex items-center gap-2 px-4 py-2.5 text-sm transition-colors hover:bg-neutral-25" style={{ color: '#5A6470' }} onClick={() => setUserMenuOpen(false)}>
                        <User className="size-4" aria-hidden="true" />User settings
                      </Link>
                      <Link to="/admin/settings" className="flex items-center gap-2 px-4 py-2.5 text-sm transition-colors hover:bg-neutral-25" style={{ color: '#5A6470' }} onClick={() => setUserMenuOpen(false)}>
                        <Settings className="size-4" aria-hidden="true" />Settings
                      </Link>
                    </>
                  )}
                  <Link to="/" className="flex items-center gap-2 px-4 py-2.5 text-sm transition-colors hover:bg-neutral-25" style={{ color: '#5A6470' }} onClick={() => setUserMenuOpen(false)}>
                    <ChevronLeft className="size-4" aria-hidden="true" />Back to Store
                  </Link>
                  <hr className="my-2 border-neutral-100" />
                  <button type="button" onClick={handleLogout} className="flex w-full items-center gap-2 px-4 py-2.5 text-sm hover:bg-red-50" style={{ color: '#EF4444' }}>
                    <LogOut className="size-4" aria-hidden="true" />Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <main className="flex-1 p-6 md:p-8">
          <Suspense fallback={
            <div className="space-y-6" aria-label="Loading page">
              <div className="h-8 w-48 animate-pulse rounded-lg bg-slate-200" />
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{Array.from({ length: 4 }, (_, index) => <div key={index} className="h-28 animate-pulse rounded-2xl bg-slate-100" />)}</div>
              <div className="h-80 animate-pulse rounded-2xl bg-slate-100" />
            </div>
          }>
            <Outlet />
          </Suspense>
        </main>
      </div>
    </div>
  )
}

export default AdminLayout
