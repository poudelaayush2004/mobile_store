import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import useWishlistStore from '../../store/wishlistStore'
import WishlistItem from '../../components/wishlist/WishlistItem'
import EmptyWishlist from '../../components/wishlist/EmptyWishlist'

function Wishlist() {
  const items = useWishlistStore((state) => state.items)

  return (
    <section className="bg-slate-50 py-10 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-8"
        >
          <div className="flex items-center gap-3">
            <Heart className="size-6 text-accent-500" aria-hidden="true" />
            <h1 className="text-2xl font-bold text-navy-950 sm:text-3xl">Your Wishlist</h1>
          </div>
          <p className="mt-2 text-slate-500">
            {items.length} saved item{items.length === 1 ? '' : 's'}
          </p>
        </motion.div>

        {items.length === 0 ? (
          <EmptyWishlist />
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="space-y-4"
          >
            {items.map((item) => (
              <WishlistItem key={item.id} item={item} />
            ))}
          </motion.div>
        )}
      </div>
    </section>
  )
}

export default Wishlist