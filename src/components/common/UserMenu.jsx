import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ChevronDown, LogIn, Package, Settings, User, UserCircle2 } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import Button from '../ui/Button'

const menuItems = [
  { to: '/profile', label: 'My Profile', icon: User },
  { to: '/orders', label: 'My Orders', icon: Package },
  { to: '/settings', label: 'Settings', icon: Settings },
]

function UserMenu({ user = null, className = '' }) {
  const [open, setOpen] = useState(false)
  const containerRef = useRef(null)
  const navigate = useNavigate()

  useEffect(() => {
    function handleClickOutside(event) {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setOpen(false)
      }
    }
    function handleKey(event) {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleKey)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleKey)
    }
  }, [])

  if (!user) {
    return (
      <Button to="/login" size="sm" variant="primary" className={className}>
        <LogIn className="size-4" aria-hidden="true" />
        Sign In
      </Button>
    )
  }

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <button
        onClick={() => setOpen((value) => !value)}
        className="flex items-center gap-2 rounded-full py-1 pl-1 pr-2 text-slate-600 transition-colors hover:bg-slate-100 hover:text-navy-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="Account menu"
      >
        <span className="inline-flex size-8 items-center justify-center rounded-full bg-navy-950 text-white">
          <UserCircle2 className="size-5" aria-hidden="true" />
        </span>
        <span className="hidden text-sm font-medium sm:inline">{user.name || 'Account'}</span>
        <ChevronDown
          className={`size-4 transition-transform ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.15 }}
            role="menu"
            className="absolute right-0 top-full z-50 mt-2 w-56 overflow-hidden rounded-2xl border border-slate-200 bg-white p-1.5 shadow-card"
          >
            <div className="border-b border-slate-100 px-3 pb-2.5 pt-2">
              <p className="text-sm font-semibold text-navy-950">{user.name || 'Guest'}</p>
              {user.email && (
                <p className="mt-0.5 truncate text-xs text-slate-500">{user.email}</p>
              )}
            </div>

            {menuItems.map(({ to, label, icon: Icon }) => (
              <Link
                key={to}
                to={to}
                onClick={() => setOpen(false)}
                role="menuitem"
                className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-slate-600 transition-colors hover:bg-slate-50 hover:text-navy-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500"
              >
                <Icon className="size-4" aria-hidden="true" />
                {label}
              </Link>
            ))}

            <button
              onClick={() => {
                setOpen(false)
                navigate('/login')
              }}
              role="menuitem"
              className="mt-1 flex w-full items-center gap-2.5 rounded-lg border-t border-slate-100 px-3 py-2 text-left text-sm text-slate-600 transition-colors hover:bg-slate-50 hover:text-navy-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500"
            >
              <LogIn className="size-4" aria-hidden="true" />
              Sign out
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default UserMenu