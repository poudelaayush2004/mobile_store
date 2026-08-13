import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Trash2, ShoppingCart } from 'lucide-react'
import ProductImage from '../catalog/ProductImage'
import ProductPrice from '../catalog/ProductPrice'
import { discountPercent } from '../../utils/productFilters'
import useCartStore from '../../store/cartStore'
import useWishlistStore from '../../store/wishlistStore'

function WishlistItem({ item }) {
  const discount = discountPercent(item)
  const addToCart = useCartStore((state) => state.addItem)
  const removeFromWishlist = useWishlistStore((state) => state.removeItem)

  const handleMoveToCart = () => {
    addToCart(item, 1)
    removeFromWishlist(item.id)
  }

  const handleRemove = () => {
    removeFromWishlist(item.id)
  }

  return (
    <motion.div
      layout
      className="flex gap-4 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm transition-shadow hover:shadow-md"
    >
      <Link to={`/products/${item.id}`} className="relative flex-shrink-0 w-24 h-24 rounded-xl overflow-hidden bg-slate-50">
        <ProductImage product={item} className="h-full w-full p-4" />
      </Link>

      <div className="flex-1 min-w-0 flex flex-col justify-between gap-2">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
              {item.brand}
            </p>
            <Link
              to={`/products/${item.id}`}
              className="block line-clamp-2 font-semibold text-navy-950 transition-colors hover:text-accent-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 rounded"
            >
              {item.name}
            </Link>
            {discount > 0 && (
              <span className="inline-flex items-center gap-1 rounded-full bg-red-50 px-2 py-0.5 text-[11px] font-bold text-red-600 mt-1">
                -{discount}%
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={handleRemove}
            aria-label={`Remove ${item.name} from wishlist`}
            className="flex-shrink-0 size-9 flex items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-red-50 hover:text-red-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-300"
          >
            <Trash2 className="size-4" aria-hidden="true" />
          </button>
        </div>

        <ProductPrice
          price={item.price}
          originalPrice={item.originalPrice}
          size="md"
          showDiscount={false}
        />

        <div className="flex items-center gap-3 pt-2 border-t border-slate-100">
          <button
            type="button"
            onClick={handleMoveToCart}
            disabled={!item.inStock}
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-navy-950 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-40"
          >
            <ShoppingCart className="size-4" aria-hidden="true" />
            {item.inStock ? 'Move to Cart' : 'Unavailable'}
          </button>
        </div>
      </div>
    </motion.div>
  )
}

export default WishlistItem