import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, Check } from 'lucide-react'
import ProductPrice from '../catalog/ProductPrice'
import DiscountBadge from './DiscountBadge'
import QuantitySelector from './QuantitySelector'
import ProductOptions from './ProductOptions'
import AddToCartButton from './AddToCartButton'
import BuyNowButton from './BuyNowButton'
import { discountPercent } from '../../utils/productFilters'

function WishlistToggle({ active, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={active ? 'Remove from wishlist' : 'Add to wishlist'}
      className={`flex size-11 shrink-0 items-center justify-center rounded-full border transition-all ${
        active
          ? 'border-red-200 bg-red-50 text-red-500'
          : 'border-slate-200 bg-white text-slate-400 hover:border-red-200 hover:bg-red-50 hover:text-red-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2'
      }`}
    >
      <motion.span whileTap={{ scale: 0.85 }} className="block">
        <Heart className="size-5" fill={active ? 'currentColor' : 'none'} aria-hidden="true" />
      </motion.span>
    </button>
  )
}

function AddedConfirmation({ show }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          className="flex items-center gap-2 rounded-xl bg-green-50 px-4 py-2.5 text-sm font-medium text-green-700"
        >
          <Check className="size-4 shrink-0" aria-hidden="true" />
          Added to cart successfully
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function ProductInfo({
  product,
  enriched,
  selectedColor,
  onColorChange,
  selectedStorage,
  onStorageChange,
  quantity,
  onQuantityChange,
  wishlisted,
  onWishlistToggle,
  onAddToCart,
  onBuyNow,
}) {
  const [added, setAdded] = useState(false)

  useEffect(() => {
    if (!added) return
    const t = setTimeout(() => setAdded(false), 2500)
    return () => clearTimeout(t)
  }, [added])

  const inStock = product.inStock
  const discount = discountPercent(product)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.4, delay: 0.1 }}
      className="space-y-5"
    >
      {/* Brand */}
      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
        {product.brand}
      </p>

      {/* Name */}
      <h1 className="text-2xl font-bold text-navy-950 sm:text-3xl">
        {product.name}
      </h1>

      {/* Price row */}
      <div className="flex flex-wrap items-center gap-3">
        <ProductPrice price={product.price} originalPrice={product.originalPrice} size="lg" showDiscount={false} />
        {discount > 0 && <DiscountBadge discount={discount} />}
      </div>

      {/* Stock */}
      <div className="flex items-center gap-2">
        <span className={`inline-block size-2 rounded-full ${inStock ? 'bg-green-500' : 'bg-red-500'}`} />
        <span className={`text-sm font-medium ${inStock ? 'text-green-700' : 'text-red-600'}`}>
          {inStock ? 'In Stock' : 'Out of Stock'}
        </span>
      </div>

      {/* Divider */}
      <div className="h-px bg-slate-100" />

      {/* Color + Storage */}
      <ProductOptions
        colors={enriched?.colors || []}
        selectedColor={selectedColor}
        onColorChange={onColorChange}
        storage={enriched?.storage}
        selectedStorage={selectedStorage}
        onStorageChange={onStorageChange}
      />

      {/* Quantity + Wishlist */}
      <div className="flex items-center gap-3">
        <div>
          <label className="mb-1.5 block text-xs font-medium text-slate-500">Quantity</label>
          <QuantitySelector
            value={quantity}
            onChange={onQuantityChange}
            disabled={!inStock}
          />
        </div>
        <div className="pt-5">
          <WishlistToggle active={wishlisted} onClick={onWishlistToggle} />
        </div>
      </div>

      {/* Actions */}
      <div className="space-y-2">
        <AddToCartButton
          disabled={!inStock}
          onClick={() => { onAddToCart?.(); setAdded(true) }}
        />
        <AddedConfirmation show={added} />
        <BuyNowButton disabled={!inStock} onClick={onBuyNow} />
      </div>

      {/* Divider */}
      <div className="h-px bg-slate-100" />

      {/* Quick facts */}
      <ul className="grid grid-cols-2 gap-3 text-xs text-slate-500">
        <li className="flex items-center gap-1.5">
          <svg className="size-4 shrink-0 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5l7 7-7 7"/></svg>
          Free shipping
        </li>
        <li className="flex items-center gap-1.5">
          <svg className="size-4 shrink-0 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/></svg>
          2-year warranty
        </li>
        <li className="flex items-center gap-1.5">
          <svg className="size-4 shrink-0 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2Z"/><polyline points="22,6 12,13 2,6"/></svg>
          Secure checkout
        </li>
        <li className="flex items-center gap-1.5">
          <svg className="size-4 shrink-0 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>
          30-day returns
        </li>
      </ul>
    </motion.div>
  )
}

export default ProductInfo
