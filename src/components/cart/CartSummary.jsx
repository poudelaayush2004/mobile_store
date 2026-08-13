import { useMemo } from 'react'
import useCartStore, { selectCartItemCount } from '../../store/cartStore'
import { motion } from 'framer-motion'
import Button from '../ui/Button'

function CartSummary() {
  const items = useCartStore((state) => state.items)
  const itemCount = useCartStore(selectCartItemCount)

  const { subtotal, discount, tax, total } = useMemo(() => {
    const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0)
    const discount = items.reduce((sum, i) => sum + (i.originalPrice ? (i.originalPrice - i.price) * i.quantity : 0), 0)
    const tax = Math.round(subtotal * 0.08 * 100) / 100
    const total = Math.round((subtotal + tax) * 100) / 100
    return { subtotal, discount, tax, total }
  }, [items])

  if (items.length === 0) return null

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="sticky top-24 rounded-2xl border bg-white p-6 shadow-sm lg:top-28"
      style={{ borderColor: '#DDE5F0' }}
    >
      <h2 className="text-lg font-semibold" style={{ color: '#021234' }}>Order Summary</h2>

      <div className="mt-4 space-y-3 text-sm">
        <div className="flex justify-between" style={{ color: '#5A6470' }}>
          <span>Subtotal ({itemCount} item{itemCount === 1 ? '' : 's'})</span>
          <span className="font-medium" style={{ color: '#021234' }}>Rs. {Math.round(subtotal).toLocaleString()}</span>
        </div>

        {discount > 0 && (
          <div className="flex justify-between" style={{ color: '#068C53' }}>
            <span>Discount</span>
            <span className="font-medium">-Rs. {Math.round(discount).toLocaleString()}</span>
          </div>
        )}

        <div className="flex justify-between" style={{ color: '#5A6470' }}>
          <span>Estimated Tax (8%)</span>
          <span className="font-medium" style={{ color: '#021234' }}>Rs. {Math.round(tax).toLocaleString()}</span>
        </div>

        <div className="flex justify-between" style={{ color: '#5A6470' }}>
          <span>Shipping</span>
          <span className="font-medium" style={{ color: '#068C53' }}>Free</span>
        </div>

        <div className="h-px" style={{ background: '#DDE5F0' }} />

        <div className="flex justify-between text-lg font-bold" style={{ color: '#021234' }}>
          <span>Total</span>
          <span>Rs. {Math.round(total).toLocaleString()}</span>
        </div>
      </div>

      <Button
        to="/checkout"
        variant="primary"
        className="mt-6 w-full rounded-xl py-3 text-base"
        disabled={items.length === 0}
      >
        Proceed to Checkout
      </Button>

      <p className="mt-4 text-center text-xs" style={{ color: '#9FAEC1' }}>
        Secure checkout. Shipping and taxes calculated at checkout.
      </p>
    </motion.div>
  )
}

export default CartSummary
