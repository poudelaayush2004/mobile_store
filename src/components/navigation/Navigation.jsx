import { NavLink } from 'react-router-dom'
import { Home, ShoppingBag, Info, MessageCircle } from 'lucide-react'

const links = [
  { to: '/', label: 'Home', end: true, icon: Home },
  { to: '/products', label: 'Products', icon: ShoppingBag },
  { to: '/about', label: 'About', icon: Info },
  { to: '/contact', label: 'Contact', icon: MessageCircle },
]

function Navigation({ className = '' }) {
  return (
    <nav aria-label="Main navigation" className={className}>
      <ul className="flex items-center justify-center gap-1.5">
        {links.map(({ to, label, end, icon: Icon }) => (
          <li key={to}>
            <NavLink
              to={to}
              end={end}
              className={({ isActive: active }) =>
                `group relative inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 ${
                  active
                    ? 'bg-brand-50 text-brand-700 shadow-sm'
                    : 'text-neutral-600 hover:bg-neutral-50/60 hover:text-brand-950'
                }`
              }
            >
              {({ isActive: active }) => (
                <>
                  <Icon className={`size-4 transition-transform duration-200 ${
                    active ? 'text-brand-600' : 'text-neutral-400 group-hover:text-brand-600'
                  }`} aria-hidden="true" />
                  <span>{label}</span>
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default Navigation
