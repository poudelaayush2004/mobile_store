import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, ShoppingCart } from 'lucide-react'
import useCartStore, { selectCartItemCount } from '../../store/cartStore'
import CartItem from '../../components/cart/CartItem'
import CartSummary from '../../components/cart/CartSummary'
import EmptyCart from '../../components/cart/EmptyCart'

function Cart() {
  const items = useCartStore((state) => state.items)
  const itemCount = useCartStore(selectCartItemCount)
  const updateQuantity = useCartStore((state) => state.updateQuantity)
  const removeItem = useCartStore((state) => state.removeItem)

  return (
    <section className="py-10 lg:py-16" style={{ background: '#F5F7FA' }}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="mb-8">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <ShoppingCart className="size-6" style={{ color: '#064BD4' }} aria-hidden="true" />
              <h1 className="text-2xl font-bold sm:text-3xl" style={{ color: '#021234' }}>Your Cart</h1>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-1.5 text-sm font-medium transition-colors"
              style={{ color: '#9FAEC1' }}
              onMouseEnter={(e) => e.currentTarget.style.color = '#064BD4'}
              onMouseLeave={(e) => e.currentTarget.style.color = '#9FAEC1'}
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              Continue Shopping
            </Link>
          </div>
          <p className="mt-2 text-sm" style={{ color: '#9FAEC1' }}>
            {itemCount} item{itemCount === 1 ? '' : 's'} in your cart
          </p>
        </motion.div>

        {items.length === 0 ? (
          <EmptyCart />
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="flex flex-col lg:flex-row gap-8"
          >
            <div className="flex-1 min-w-0 space-y-4">
              {items.map((item) => (
                <CartItem key={item.id} item={item} onUpdateQuantity={updateQuantity} onRemove={removeItem} />
              ))}
            </div>
            <div className="w-full lg:w-80 flex-shrink-0">
              <CartSummary />
            </div>
          </motion.div>
        )}
      </div>
    </section>
  )
}

export default Cart
