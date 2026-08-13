import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, Search } from 'lucide-react'
import Logo from '../common/Logo'
import SearchBar from '../common/SearchBar'
import CartButton from '../common/CartButton'
import WishlistButton from '../common/WishlistButton'
import UserMenu from '../common/UserMenu'
import Navigation from '../navigation/Navigation'
import CategoryNavigation from '../navigation/CategoryNavigation'
import MobileMenu from './MobileMenu'
import useCartStore, { selectCartItemCount } from '../../store/cartStore'
import useWishlistStore, { selectWishlistItemCount } from '../../store/wishlistStore'

function Header({ user = null }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  const cartCount = useCartStore(selectCartItemCount)
  const wishlistCount = useWishlistStore(selectWishlistItemCount)
  
  // Show category navigation only on products page
  const showCategories = location.pathname === '/products'

  return (
    <header className="sticky top-0 z-30 bg-gradient-to-b from-white via-white/98 to-white/95 shadow-sm backdrop-blur-md border-b border-neutral-100/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Top row - Logo, Search, Actions */}
        <div className="flex items-center justify-between gap-3 py-3 sm:py-4">
          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(true)}
            className="group inline-flex rounded-lg p-2 text-neutral-500 transition-all duration-200 hover:bg-neutral-100 hover:text-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 lg:hidden"
            aria-label="Open menu"
            aria-expanded={mobileOpen}
          >
            <Menu className="size-6 transition-transform group-hover:scale-110" aria-hidden="true" />
          </button>

          <Logo className="shrink-0" />

          {/* Desktop search */}
          <div className="hidden flex-1 justify-center px-4 lg:flex">
            <SearchBar className="w-full max-w-2xl" />
          </div>

          {/* Actions - Right side */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <Link
              to="/search"
              className="group inline-flex rounded-full p-2.5 text-neutral-500 transition-all duration-200 hover:bg-neutral-100 hover:text-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 lg:hidden"
              aria-label="Search"
            >
              <Search className="size-5 transition-transform group-hover:scale-110" aria-hidden="true" />
            </Link>

            <div className="hidden lg:block">
              <WishlistButton count={wishlistCount} />
            </div>

            <CartButton count={cartCount} />

            <div className="hidden lg:block">
              <UserMenu user={user} />
            </div>
          </div>
        </div>

        {/* Mobile search bar */}
        <div className="flex lg:hidden -mx-4 px-4 pb-3">
          <SearchBar variant="compact" className="w-full" />
        </div>
      </div>

      {/* Navigation rows — desktop only */}
      <div className="hidden border-t border-neutral-100/50 bg-neutral-50/50 lg:block">
        <div className="mx-auto max-w-7xl px-6 py-4">
          <div className="flex flex-col items-center justify-center gap-4">
            <Navigation />
            {showCategories && (
              <div className="w-full">
                <CategoryNavigation />
              </div>
            )}
          </div>
        </div>
      </div>

      <MobileMenu
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        cartCount={cartCount}
        wishlistCount={wishlistCount}
        user={user}
      />
    </header>
  )
}

export default Header
