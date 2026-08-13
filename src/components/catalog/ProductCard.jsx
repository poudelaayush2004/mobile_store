import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Check, Heart, ShoppingCart, Sparkles } from 'lucide-react'
import { useState } from 'react'
import ProductImage from './ProductImage'
import ProductBadge from './ProductBadge'
import ProductPrice from './ProductPrice'
import { discountPercent } from '../../utils/productFilters'
import useCartStore from '../../store/cartStore'
import useWishlistStore from '../../store/wishlistStore'

function ProductCard({ product, index = 0 }) {
  const discount = discountPercent(product)
  const addToCart = useCartStore((state) => state.addItem)
  const wishlisted = useWishlistStore((state) => state.isWishlisted(product.id))
  const toggleWishlist = useWishlistStore((state) => state.toggleWishlist)
  const [added, setAdded] = useState(false)

  function handleAddToCart() {
    if (!product.inStock) return
    addToCart(product, 1)
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm hover:shadow-xl transition-all duration-300 hover:border-brand-300"
    >
      {/* Image Container */}
      <Link to={`/products/${product.id}`} className="relative block overflow-hidden bg-neutral-50">
        <div className="relative">
          <ProductImage product={product} />
          
          {/* Overlay on hover */}
          <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-5 transition-opacity duration-300" />
        </div>

        <ProductBadge label={product.badge} />

        {/* Discount Badge */}
        {discount > 0 && (
          <motion.span
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            className="absolute right-3 top-3 rounded-full px-3 py-1 text-xs font-bold text-white bg-gradient-to-r from-red-500 to-pink-500 shadow-md"
          >
            -{discount}%
          </motion.span>
        )}

        {/* Wishlist Button */}
        <motion.button
          onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleWishlist(product) }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          className={`absolute bottom-3 right-3 flex size-10 items-center justify-center rounded-full shadow-lg transition-all focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:outline-none ${
            wishlisted
              ? 'bg-gradient-to-br from-red-50 to-pink-50 text-red-500 scale-100'
              : 'bg-white text-neutral-400 hover:bg-red-50 hover:text-red-500 opacity-0 sm:opacity-0 sm:group-hover:opacity-100'
          }`}
        >
          <motion.div
            animate={wishlisted ? { scale: [1, 1.2, 1] } : {}}
            transition={{ duration: 0.3 }}
          >
            <Heart className="size-5" fill={wishlisted ? 'currentColor' : 'none'} aria-hidden="true" />
          </motion.div>
        </motion.button>
      </Link>

      {/* Content */}
      <div className="flex flex-1 flex-col gap-2.5 p-5">
        <p className="text-xs font-bold uppercase tracking-widest text-neutral-400">
          {product.brand}
        </p>

        <Link
          to={`/products/${product.id}`}
          className="line-clamp-2 text-sm font-bold text-neutral-900 transition-colors hover:text-brand-600 group-hover:text-brand-600"
        >
          {product.name}
        </Link>

        <div className="mt-auto pt-2">
          <ProductPrice price={product.price} originalPrice={product.originalPrice} />
        </div>

        {!product.inStock && (
          <span className="text-xs font-semibold text-red-600 bg-red-50 px-2 py-1 rounded-md text-center">
            Out of Stock
          </span>
        )}

        {product.inStock && product.badge === 'New' && (
          <motion.span
            animate={{ y: [0, -2, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md text-center flex items-center justify-center gap-1"
          >
            <Sparkles className="size-3" />
            New Arrival
          </motion.span>
        )}

        <motion.button
          disabled={!product.inStock}
          onClick={handleAddToCart}
          whileHover={product.inStock ? { scale: 1.02 } : {}}
          whileTap={product.inStock ? { scale: 0.98 } : {}}
          aria-label={product.inStock ? `Add ${product.name} to cart` : `${product.name} unavailable`}
          className={`mt-3 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold text-white transition-all duration-300 disabled:pointer-events-none disabled:opacity-50 shadow-sm hover:shadow-md ${
            added
              ? 'bg-gradient-to-r from-emerald-500 to-teal-500'
              : 'bg-gradient-to-r from-brand-600 to-blue-600 hover:shadow-lg'
          }`}
        >
          <motion.div
            animate={added ? { scale: [1, 1.2, 1] } : {}}
            transition={{ duration: 0.4 }}
          >
            {added ? (
              <Check className="size-5" aria-hidden="true" />
            ) : (
              <ShoppingCart className="size-5" aria-hidden="true" />
            )}
          </motion.div>
          <span>
            {added ? 'Added!' : product.inStock ? 'Add to Cart' : 'Unavailable'}
          </span>
        </motion.button>
      </div>
    </motion.div>
  )
}

export default ProductCard
