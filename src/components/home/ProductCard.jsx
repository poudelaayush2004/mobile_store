import { Link } from 'react-router-dom'
import { Heart, ShoppingCart } from 'lucide-react'
import { motion } from 'framer-motion'
import productImage from '../../data/productImage'
import useCartStore from '../../store/cartStore'
import useWishlistStore from '../../store/wishlistStore'

function ProductCard({ product, index = 0 }) {
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0

  const addToCart = useCartStore((state) => state.addItem)
  const wishlisted = useWishlistStore((state) => state.isWishlisted(product.id))
  const toggleWishlist = useWishlistStore((state) => state.toggleWishlist)

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-neutral-100 bg-white shadow-card transition-shadow hover:shadow-lg"
    >
      <Link to={`/products/${product.id}`} className="relative block aspect-square overflow-hidden p-6" style={{ background: '#F5F7FA' }}>
        <img
          src={productImage(product)}
          alt={product.name}
          className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />

        {product.badge && (
          <span
            className="absolute left-3 top-3 rounded-full px-2.5 py-1 text-xs font-semibold text-white"
            style={{ background: product.badge === 'New' ? '#064BD4' : product.badge === 'Best Seller' ? '#021234' : '#FA6325' }}
          >
            {product.badge}
          </span>
        )}

        {discount > 0 && (
          <span className="absolute right-3 top-3 rounded-full px-2 py-0.5 text-[11px] font-bold text-white" style={{ background: '#EF427B' }}>
            -{discount}%
          </span>
        )}

        <button
          onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleWishlist(product) }}
          aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          className={`absolute bottom-3 right-3 flex size-9 items-center justify-center rounded-full shadow-md transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 ${
            wishlisted
              ? 'bg-red-50 text-red-500 opacity-100'
              : 'bg-white opacity-100 hover:bg-red-50 hover:text-red-500 sm:opacity-0 sm:group-hover:opacity-100'
          }`}
          style={!wishlisted ? { color: '#9FAEC1' } : {}}
        >
          <Heart className="size-4" fill={wishlisted ? 'currentColor' : 'none'} aria-hidden="true" />
        </button>
      </Link>

      <div className="flex flex-1 flex-col gap-1.5 p-4">
        <p className="text-xs font-medium uppercase tracking-wide" style={{ color: '#A8B0BA' }}>{product.brand}</p>
        <Link to={`/products/${product.id}`} className="line-clamp-2 text-sm font-semibold transition-colors hover:text-brand-700" style={{ color: '#021234' }}>
          {product.name}
        </Link>

        <div className="mt-auto flex items-baseline gap-2 pt-1">
          <span className="text-lg font-bold" style={{ color: '#021234' }}>Rs. {Math.round(product.price).toLocaleString()}</span>
          {product.originalPrice && (
            <span className="text-sm line-through" style={{ color: '#A8B0BA' }}>Rs. {Math.round(product.originalPrice).toLocaleString()}</span>
          )}
        </div>

        <button
          onClick={() => { if (product.inStock) addToCart(product, 1) }}
          disabled={!product.inStock}
          aria-label={product.inStock ? `Add ${product.name} to cart` : `${product.name} unavailable`}
          className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium text-white transition-colors disabled:pointer-events-none disabled:opacity-40"
          style={{ background: '#064BD4' }}
          onMouseEnter={(e) => e.currentTarget.style.background = '#0864E5'}
          onMouseLeave={(e) => e.currentTarget.style.background = '#064BD4'}
        >
          <ShoppingCart className="size-4" aria-hidden="true" />
          {product.inStock ? 'Add to Cart' : 'Unavailable'}
        </button>
      </div>
    </motion.div>
  )
}

export default ProductCard
