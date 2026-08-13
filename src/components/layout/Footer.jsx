import { Link } from 'react-router-dom'
import { AtSign, Globe, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react'
import Logo from '../common/Logo'

const shopLinks = [
  { to: '/products', label: 'All Products' },
  { to: '/products?category=phones', label: 'Phones' },
  { to: '/products?category=accessories', label: 'Accessories' },
  { to: '/products?category=deals', label: 'Deals' },
]

const companyLinks = [
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Contact' },
  { to: '/wishlist', label: 'Wishlist' },
  { to: '/cart', label: 'Cart' },
]

const supportLinks = [
  { to: '/settings', label: 'Settings' },
  { to: '/orders', label: 'My Orders' },
  { to: '/profile', label: 'Profile' },
  { to: '/login', label: 'Sign In' },
]

const socialLinks = [
  { label: 'Instagram', icon: AtSign, href: '#' },
  { label: 'X (Twitter)', icon: Send, href: '#' },
  { label: 'YouTube', icon: Globe, href: '#' },
  { label: 'Community', icon: MessageCircle, href: '#' },
]

function FooterCol({ title, links }) {
  return (
    <div>
      <h3 className="text-sm font-semibold uppercase tracking-wider text-white">{title}</h3>
      <ul className="mt-4 space-y-2.5">
        {links.map(({ to, label }) => (
          <li key={label}>
            <Link
              to={to}
              className="text-sm text-brand-200 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 rounded"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Footer() {
  return (
    <footer className="bg-brand-950 text-brand-200">
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand column */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Logo variant="light" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-brand-200/70">
              Premium mobile store — phones, tablets, audio, and accessories with fast delivery
              and competitive prices.
            </p>

            {/* Contact */}
            <div className="mt-5 space-y-2 text-sm text-brand-200/70">
              <p className="flex items-center gap-2">
                <MapPin className="size-4 shrink-0 text-brand-400" aria-hidden="true" />
                123 Tech Street, Suite 400
              </p>
              <p className="flex items-center gap-2">
                <Phone className="size-4 shrink-0 text-brand-400" aria-hidden="true" />
                +1 (555) 123-4567
              </p>
              <p className="flex items-center gap-2">
                <Mail className="size-4 shrink-0 text-brand-400" aria-hidden="true" />
                support@apstore.com
              </p>
            </div>

            {/* Social */}
            <div className="mt-5 flex gap-2">
              {socialLinks.map(({ label, icon: Icon, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="inline-flex size-9 items-center justify-center rounded-full border border-white/10 text-brand-200/70 transition-colors hover:border-brand-600 hover:bg-brand-600/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
                >
                  <Icon className="size-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <FooterCol title="Shop" links={shopLinks} />
          <FooterCol title="Company" links={companyLinks} />
          <FooterCol title="Support" links={supportLinks} />
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-sm text-brand-200/60 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} AP Store. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/privacy" className="transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 rounded">
              Privacy Policy
            </Link>
            <Link to="/terms" className="transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 rounded">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
