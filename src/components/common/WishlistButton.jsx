import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import Badge from '../ui/Badge'

function WishlistButton({ count = 0, className = '', label = 'Wishlist' }) {
  return (
    <Link
      to="/wishlist"
      className={`relative inline-flex items-center gap-2 rounded-full p-2.5 text-slate-600 transition-colors hover:bg-slate-100 hover:text-navy-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 ${className}`}
      aria-label={`${label}, ${count} item${count === 1 ? '' : 's'}`}
    >
      <motion.span
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        transition={{ duration: 0.15 }}
        className="block"
      >
        <Heart className="size-5" aria-hidden="true" />
      </motion.span>
      {count > 0 && <Badge count={count} className="absolute -right-0.5 -top-0.5" />}
    </Link>
  )
}

export default WishlistButton
