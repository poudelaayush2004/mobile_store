import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Trash2 } from 'lucide-react'
import ProductImage from '../catalog/ProductImage'
import ProductPrice from '../catalog/ProductPrice'
import QuantitySelector from '../product-detail/QuantitySelector'
import { discountPercent } from '../../utils/productFilters'

function CartItem({ item, onUpdateQuantity, onRemove }) {
  const discount = discountPercent(item)

  return (
    <motion.div
      layout
      className="flex gap-4 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm transition-shadow hover:shadow-md"
    >
      <Link to={`/products/${item.id}`} className="relative flex-shrink-0 w-24 h-24 rounded-xl overflow-hidden bg-slate-50">
        <ProductImage product={item} className="h-full w-full p-4" />
      </Link>

      <div className="flex-1 min-w-0 flex flex-col gap-2">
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
            onClick={() => onRemove(item.id)}
            aria-label={`Remove ${item.name} from cart`}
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

        <div className="flex items-center justify-between">
          <div>
            <label className="sr-only">Quantity</label>
            <QuantitySelector
              value={item.quantity}
              onChange={(qty) => onUpdateQuantity(item.id, qty)}
              max={10}
            />
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default CartItem