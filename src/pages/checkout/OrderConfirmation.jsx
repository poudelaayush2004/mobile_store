import { Link, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  CheckCircle2,
  Package,
  Truck,
  MapPin,
  CreditCard,
  ShoppingBag,
  ArrowRight,
} from 'lucide-react'
import useCheckoutStore from '../../store/checkoutStore'
import { formatMoney } from '../../utils/orderStatus'

const PAYMENT_LABELS = {
  cod: 'Cash on Delivery',
  esewa: 'eSewa',
  khalti: 'Khalti',
  card: 'Credit / Debit Card',
}

const DELIVERY_LABELS = {
  standard: 'Standard Delivery',
  express: 'Express Delivery',
  pickup: 'Store Pickup',
}

function OrderConfirmation() {
  const order = useCheckoutStore((state) => state.order)

  if (!order) {
    return <Navigate to="/" replace />
  }

  const formattedDate = new Date(order.placedAt).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
  const estimatedDate = new Date(order.estimatedDelivery).toLocaleDateString(undefined, {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  })

  return (
    <section className="bg-slate-50 py-10 lg:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        {/* Success header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="rounded-2xl border border-slate-100 bg-white p-8 text-center shadow-sm"
        >
          <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-emerald-50">
            <CheckCircle2 className="size-9 text-emerald-500" aria-hidden="true" />
          </div>
          <h1 className="mt-4 text-2xl font-bold text-navy-950 sm:text-3xl">Thank you for your order!</h1>
          <p className="mt-2 text-sm text-slate-500">
            Your order has been placed successfully. A confirmation email will be sent to{' '}
            <span className="font-medium text-navy-950">{order.customerInfo.email}</span>.
          </p>
          <div className="mt-6 inline-flex flex-col items-center gap-1 rounded-xl bg-slate-50 px-6 py-4">
            <span className="text-xs font-medium uppercase tracking-wide text-slate-500">Order Number</span>
            <span className="text-xl font-bold text-accent-600">{order.orderNumber}</span>
            <span className="text-xs text-slate-400">Placed on {formattedDate}</span>
          </div>
        </motion.div>

        <div className="mt-6 space-y-6">
          {/* Order summary */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm"
          >
            <div className="flex items-center gap-2">
              <Package className="size-5 text-accent-500" aria-hidden="true" />
              <h2 className="text-lg font-bold text-navy-950">Order Summary</h2>
            </div>

            <ul className="mt-4 divide-y divide-slate-100" role="list">
              {order.items.map((item) => (
                <li key={item.id} className="flex items-center justify-between gap-4 py-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-xs font-bold text-slate-600">
                      {item.quantity}x
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-navy-950">{item.name}</p>
                      <p className="text-xs text-slate-500">{formatMoney(item.price)} each</p>
                    </div>
                  </div>
                  <span className="shrink-0 text-sm font-semibold text-navy-950">
                    {formatMoney(item.price * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-2 h-px bg-slate-100" />

            <div className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal</span>
                <span className="font-medium text-navy-950">{formatMoney(order.subtotal)}</span>
              </div>
              {order.discount > 0 && (
                <div className="flex justify-between text-emerald-600">
                  <span>Discount</span>
                  <span className="font-medium">-{formatMoney(order.discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-slate-600">
                <span>Shipping</span>
                <span className={order.shipping === 0 ? 'font-medium text-emerald-600' : 'font-medium text-navy-950'}>
                  {order.shipping === 0 ? 'Free' : formatMoney(order.shipping)}
                </span>
              </div>
              <div className="flex justify-between text-base font-bold text-navy-950">
                <span>Total</span>
                <span>{formatMoney(order.total)}</span>
              </div>
            </div>
          </motion.div>

          {/* Delivery info */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm"
          >
            <div className="flex items-center gap-2">
              <Truck className="size-5 text-accent-500" aria-hidden="true" />
              <h2 className="text-lg font-bold text-navy-950">Delivery Information</h2>
            </div>

            <div className="mt-4 space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-slate-400" aria-hidden="true" />
                <div className="text-sm text-slate-600">
                  <p className="font-medium text-navy-950">
                    {order.shippingAddress.firstName} {order.shippingAddress.lastName}
                  </p>
                  <p>{order.shippingAddress.addressLine1}</p>
                  {order.shippingAddress.addressLine2 && <p>{order.shippingAddress.addressLine2}</p>}
                  <p>
                    {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}
                  </p>
                  <p>{order.shippingAddress.country}</p>
                  <p className="mt-1">{order.shippingAddress.phone}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CreditCard className="mt-0.5 size-4 shrink-0 text-slate-400" aria-hidden="true" />
                <div className="text-sm text-slate-600">
                  <p className="font-medium text-navy-950">{PAYMENT_LABELS[order.paymentMethod]}</p>
                  {order.paymentMethod === 'cod' && <p>Pay on delivery</p>}
                </div>
              </div>

              <div className="rounded-xl bg-emerald-50 p-4">
                <p className="text-sm font-semibold text-emerald-700">Estimated Delivery</p>
                <p className="mt-0.5 text-sm text-emerald-600">
                  {DELIVERY_LABELS[order.deliveryMethod]} — {estimatedDate}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Continue shopping */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="flex flex-col gap-3 sm:flex-row"
          >
            <Link
              to="/products"
              className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-navy-950 px-6 text-sm font-semibold text-white transition-colors hover:bg-accent-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2"
            >
              <ShoppingBag className="size-4" aria-hidden="true" />
              Continue Shopping
            </Link>
            <Link
              to="/orders"
              className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-6 text-sm font-semibold text-slate-700 transition-colors hover:border-navy-950 hover:text-navy-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2"
            >
              View My Orders
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default OrderConfirmation
