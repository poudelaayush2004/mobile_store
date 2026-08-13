import { Link, useLocation } from 'react-router-dom'
import { User, Package, MapPin, Settings, LogOut } from 'lucide-react'

const NAV_ITEMS = [
  { path: '/profile', label: 'Profile', icon: User },
  { path: '/orders', label: 'Orders', icon: Package },
  { path: '/addresses', label: 'Addresses', icon: MapPin },
  { path: '/settings', label: 'Settings', icon: Settings },
]

function AccountSidebar() {
  const location = useLocation()

  const isActive = (item) =>
    location.pathname === item.path || location.pathname.startsWith(`${item.path}/`)

  return (
    <aside className="w-full lg:w-64 shrink-0">
      <nav className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm" aria-label="Account navigation">
        {/* Profile & Orders */}
        <div className="space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon
            const active = isActive(item)
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 ${
                  active
                    ? 'bg-accent-50 text-accent-600'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-navy-950'
                }`}
                aria-current={active ? 'page' : undefined}
              >
                <Icon className="size-5 shrink-0" aria-hidden="true" />
                {item.label}
              </Link>
            )
          })}
        </div>

        <div className="my-4 h-px bg-slate-100" />

        {/* Sign out */}
        <Link
          to="/login"
          className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-300"
        >
          <LogOut className="size-5 shrink-0" aria-hidden="true" />
          Sign Out
        </Link>
      </nav>
    </aside>
  )
}

export default AccountSidebar