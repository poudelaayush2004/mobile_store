import { useEffect, useRef } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Heart, LogIn, ShoppingCart, User, X, Home, ShoppingBag, Info, MessageCircle, ChevronRight, Smartphone, Tablet, Laptop, Headphones, Package, Zap } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import Logo from '../common/Logo'
import SearchBar from '../common/SearchBar'
import Badge from '../ui/Badge'
import useFocusTrap from '../../hooks/useFocusTrap'

const navLinks = [
  { to: '/', label: 'Home', end: true, icon: Home },
  { to: '/products', label: 'Products', icon: ShoppingBag },
  { to: '/about', label: 'About', icon: Info },
  { to: '/contact', label: 'Contact', icon: MessageCircle },
]

const categoryLinks = [
  { to: '/products?category=phones', label: 'Phones', icon: Smartphone },
  { to: '/products?category=tablets', label: 'Tablets', icon: Tablet },
  { to: '/products?category=laptops', label: 'Laptops', icon: Laptop },
  { to: '/products?category=audio', label: 'Audio', icon: Headphones },
  { to: '/products?category=accessories', label: 'Accessories', icon: Package },
  { to: '/products?category=deals', label: 'Hot Deals', icon: Zap },
]

function MobileMenu({ open, onClose, cartCount = 0, wishlistCount = 0, user = null }) {
  const menuRef = useRef(null)
  useFocusTrap(menuRef, open)
  useEffect(() => {
    if (!open) return
    document.body.style.overflow = 'hidden'
    function onKey(e) { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.05 } },
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: { opacity: 1, x: 0 },
  }

  return (
    <AnimatePresence>
      {open && (
        <div className="lg:hidden">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-brand-950/60 backdrop-blur-sm"
            aria-hidden="true"
          />

          <motion.aside
            ref={menuRef}
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'tween', duration: 0.3, ease: 'easeInOut' }}
            className="fixed inset-y-0 left-0 z-50 flex w-[85%] max-w-sm flex-col bg-gradient-to-b from-white to-neutral-50"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile menu"
          >
            {/* Header with close button */}
            <div className="flex items-center justify-between border-b border-neutral-200 bg-white px-5 py-4 shadow-sm">
              <Logo />
              <button
                onClick={onClose}
                className="group inline-flex rounded-lg p-2 text-neutral-400 transition-all duration-200 hover:bg-neutral-100 hover:text-neutral-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
                aria-label="Close menu"
              >
                <X className="size-5 transition-transform group-hover:scale-110" aria-hidden="true" />
              </button>
            </div>

            {/* Search bar */}
            <div className="border-b border-neutral-100 bg-white px-5 py-3">
              <SearchBar variant="compact" className="w-full" />
            </div>

            {/* Scrollable content */}
            <nav className="no-scrollbar flex-1 overflow-y-auto px-3 py-4" aria-label="Mobile menu">
              <motion.div variants={containerVariants} initial="hidden" animate="visible">
                {/* Main Navigation */}
                <div className="mb-6">
                  <p className="mb-3 px-2 text-xs font-bold uppercase tracking-widest text-neutral-400">
                    Menu
                  </p>
                  <ul className="space-y-1">
                    {navLinks.map(({ to, label, end, icon: Icon }) => (
                      <motion.li key={to} variants={itemVariants}>
                        <NavLink
                          to={to}
                          end={end}
                          onClick={onClose}
                          className={({ isActive }) =>
                            `group flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 ${
                              isActive
                                ? 'bg-gradient-to-r from-brand-600 to-brand-500 text-white shadow-md'
                                : 'text-neutral-700 hover:bg-neutral-100 active:bg-neutral-100'
                            }`
                          }
                        >
                          <span className="flex items-center gap-3">
                            <Icon className="size-4" aria-hidden="true" />
                            {label}
                          </span>
                          <ChevronRight className="size-4 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                        </NavLink>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                {/* Categories */}
                <div className="mb-6">
                  <p className="mb-3 px-2 text-xs font-bold uppercase tracking-widest text-neutral-400">
                    Shop by Category
                  </p>
                  <ul className="space-y-1">
                    {categoryLinks.map(({ to, label, icon: Icon }) => (
                      <motion.li key={label} variants={itemVariants}>
                        <Link
                          to={to}
                          onClick={onClose}
                          className="group flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-neutral-600 transition-all duration-200 hover:bg-neutral-100 hover:text-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 active:bg-neutral-100"
                        >
                          <span className="flex items-center gap-3">
                            <Icon className="size-4 text-neutral-400 group-hover:text-brand-600" aria-hidden="true" />
                            {label}
                          </span>
                          <ChevronRight className="size-4 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                        </Link>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </nav>

            {/* Footer - Cart, Wishlist, Auth */}
            <motion.div 
              className="border-t border-neutral-200 bg-white px-3 py-4 space-y-3"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              {/* Quick Actions */}
              <div className="grid grid-cols-2 gap-3">
                <Link
                  to="/wishlist"
                  onClick={onClose}
                  className="group flex items-center justify-center gap-2 rounded-lg border-2 border-neutral-200 bg-white px-3 py-3 text-sm font-semibold text-neutral-700 transition-all duration-200 hover:border-pink-400 hover:bg-pink-50 hover:text-pink-600"
                >
                  <Heart className="size-4 transition-transform group-hover:scale-110" aria-hidden="true" />
                  {wishlistCount > 0 && <Badge count={wishlistCount} variant="dot" />}
                </Link>
                <Link
                  to="/cart"
                  onClick={onClose}
                  className="group flex items-center justify-center gap-2 rounded-lg border-2 border-neutral-200 bg-white px-3 py-3 text-sm font-semibold text-neutral-700 transition-all duration-200 hover:border-blue-400 hover:bg-blue-50 hover:text-blue-600"
                >
                  <ShoppingCart className="size-4 transition-transform group-hover:scale-110" aria-hidden="true" />
                  {cartCount > 0 && <Badge count={cartCount} variant="dot" />}
                </Link>
              </div>

              {/* Account Section */}
              {user ? (
                <Link
                  to="/profile"
                  onClick={onClose}
                  className="flex items-center justify-between rounded-lg bg-gradient-to-r from-brand-50 to-brand-25 px-3 py-3 text-sm font-semibold text-brand-700 transition-all duration-200 hover:shadow-md"
                >
                  <span className="flex items-center gap-2">
                    <div className="flex items-center justify-center rounded-full bg-brand-200 w-6 h-6">
                      <User className="size-4 text-brand-700" aria-hidden="true" />
                    </div>
                    {user.name || 'Profile'}
                  </span>
                  <ChevronRight className="size-4" aria-hidden="true" />
                </Link>
              ) : (
                <Link
                  to="/login"
                  onClick={onClose}
                  className="flex items-center justify-between rounded-lg bg-gradient-to-r from-brand-600 to-brand-700 px-3 py-3 text-sm font-semibold text-white transition-all duration-200 hover:shadow-lg active:shadow-md"
                >
                  <span className="flex items-center gap-2">
                    <LogIn className="size-4" aria-hidden="true" />
                    Sign In
                  </span>
                  <ChevronRight className="size-4" aria-hidden="true" />
                </Link>
              )}
            </motion.div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}

export default MobileMenu
