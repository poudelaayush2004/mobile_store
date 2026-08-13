import { Link } from 'react-router-dom'
import { BatteryCharging, ShoppingCart, Smartphone, Tablet, Headphones, Zap } from 'lucide-react'
import categories from '../../data/categories'

// Icon mapping for category types
const iconMap = {
  Smartphone: Smartphone,
  Tablet: Tablet,
  Headphones: Headphones,
  Zap: Zap,
  BatteryCharging: BatteryCharging,
}

function CategoryNavigation({ className = '' }) {
  const navCategories = [
    { label: 'All', to: '/products', icon: ShoppingCart },
    ...categories.map((cat) => ({
      label: cat.name,
      to: `/products?category=${cat.slug}`,
      icon: iconMap[cat.icon] || Headphones,
    })),
  ]

  return (
    <nav aria-label="Product categories" className={className}>
      <ul className="no-scrollbar flex items-center justify-center gap-1.5 overflow-x-auto pb-1">
        {navCategories.map(({ to, label, icon: Icon }) => (
          <li key={label} className="shrink-0">
            <Link
              to={to}
              className="group inline-flex items-center gap-1.5 rounded-full bg-gradient-to-b from-neutral-50 to-white px-3.5 py-2 text-xs font-semibold text-slate-600 shadow-sm transition-all duration-200 hover:from-brand-50 hover:to-brand-25 hover:text-brand-700 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 active:shadow-none"
            >
              <Icon className="size-3.5 transition-transform duration-200 group-hover:scale-110 group-hover:text-brand-600" aria-hidden="true" />
              <span className="hidden sm:inline">{label}</span>
              <span className="sm:hidden">{label.slice(0, 3)}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default CategoryNavigation
