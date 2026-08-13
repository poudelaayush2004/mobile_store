import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  CheckCircle2,
  Truck,
  Package,
  MapPin,
  CreditCard,
  XCircle,
} from 'lucide-react'
import productImage from '../../data/productImage'
import {
  ORDER_STATUSES,
  DELIVERY_LABELS,
  PAYMENT_LABELS,
  formatOrderDate,
  formatMoney,
} from '../../utils/orderStatus'

const TIMELINE_STEPS = [
  { key: 'placed', label: 'Placed', icon: Package },
  { key: 'processing', label: 'Processing', icon: CheckCircle2 },
  { key: 'shipped', label: 'Shipped', icon: Truck },
  { key: 'delivered', label: 'Delivered', icon: CheckCircle2 },
]

function OrderDetails({ order }) {
  const status = ORDER_STATUSES[order.status]
  const isCancelled = order.status === 'cancelled'

  const timelineIndex = isCancelled
    ? -1
    : TIMELINE_STEPS.findIndex((s) => s.key === order.status)

  return (
    <div className="space-y-6">
      {/* Back link */}
      <Link
        to="/orders"
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition-colors hover:text-navy-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 rounded"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Back to Orders
      </Link>

      {/* Order header */}
      <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-navy-950">Order {order.id}</h2>
            <p className="mt-1 text-sm text-slate-500">
              Placed on {formatOrderDate(order.placedAt)}
            </p>
          </div>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${status.badge}`}
          >
            <span className={`size-1.5 rounded-full ${status.dot}`} aria-hidden="true" />
            {status.label}
          </span>
        </div>

        {/* Timeline */}
        {isCancelled ? (
          <div className="mt-6 flex items-center gap-3 rounded-xl bg-red-50 p-4">
            <XCircle className="size-5 shrink-0 text-red-500" aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold text-red-700">This order has been cancelled</p>
              <p className="text-xs text-red-600">If you have any questions, please contact support.</p>
            </div>
          </div>
        ) : (
          <div className="mt-6" aria-label="Order status timeline">
            <div className="flex items-start">
              {TIMELINE_STEPS.map((step, idx) => {
                const Icon = step.icon
                const isDone = idx <= timelineIndex
                const isCurrent = idx === timelineIndex
                return (
                  <div key={step.key} className="flex flex-1 flex-col items-center text-center">
                    <div className="relative flex flex-col items-center">
                      <span
                        className={`flex size-10 items-center justify-center rounded-full border-2 transition-colors ${
                          isDone
                            ? 'border-accent-500 bg-accent-50 text-accent-600'
                            : 'border-slate-200 bg-white text-slate-400'
                        } ${isCurrent ? 'ring-2 ring-accent-500/20' : ''}`}
                      >
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      {idx < TIMELINE_STEPS.length - 1 && (
                        <div
                          className={`absolute top-0 left-1/2 h-0.5 w-full translate-x-px ${
                            isDone && idx < timelineIndex ? 'bg-accent-500' : 'bg-slate-200'
                          }`}
                          style={{ top: '50%' }}
                        />
                      )}
                    </div>
                    <p
                      className={`mt-2 text-xs font-medium ${
                        isDone ? 'text-accent-600' : 'text-slate-400'
                      }`}
                    >
                      {step.label}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </div>

      {/* Items */}
      <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-2">
          <Package className="size-5 text-accent-500" aria-hidden="true" />
          <h3 className="text-lg font-bold text-navy-950">Order Items</h3>
        </div>
        <ul className="mt-4 space-y-4" role="list">
          {order.items.map((item) => (
            <li key={item.id} className="flex items-center gap-4">
              <img
                src={productImage(item)}
                alt={item.name}
                className="size-14 shrink-0 rounded-xl bg-slate-50 object-cover p-1"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-navy-950">{item.name}</p>
                <p className="text-xs text-slate-500">
                  {item.brand} &middot; Qty: {item.quantity}
                </p>
              </div>
              <span className="shrink-0 text-sm font-bold text-navy-950">
                {formatMoney(item.price * item.quantity)}
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-4 h-px bg-slate-100" />

        <div className="mt-4 space-y-2 text-sm">
          <Row label="Subtotal" value={formatMoney(order.subtotal)} />
          {order.discount > 0 && (
            <Row
              label="Discount"
              value={`-${formatMoney(order.discount)}`}
              valueClass="text-emerald-600"
            />
          )}
          <Row
            label="Shipping"
            value={order.shipping === 0 ? 'Free' : formatMoney(order.shipping)}
            valueClass={order.shipping === 0 ? 'text-emerald-600 font-semibold' : 'text-navy-950 font-medium'}
          />
          <div className="h-px bg-slate-100" />
          <Row
            label="Total"
            value={formatMoney(order.total)}
            labelClass="font-bold text-navy-950"
            valueClass="font-bold text-navy-950 text-base"
          />
        </div>
      </div>

      {/* Delivery & Payment */}
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-2">
            <MapPin className="size-5 text-accent-500" aria-hidden="true" />
            <h3 className="text-base font-bold text-navy-950">Shipping Address</h3>
          </div>
          <div className="mt-3 text-sm text-slate-600">
            <p className="font-medium text-navy-950">
              {order.shippingAddress.firstName} {order.shippingAddress.lastName}
            </p>
            <p>{order.shippingAddress.addressLine1}</p>
            {order.shippingAddress.addressLine2 && (
              <p>{order.shippingAddress.addressLine2}</p>
            )}
            <p>
              {order.shippingAddress.city}, {order.shippingAddress.state}{' '}
              {order.shippingAddress.zipCode}
            </p>
            <p>{order.shippingAddress.country}</p>
            <p className="mt-1">{order.shippingAddress.phone}</p>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-2">
            <CreditCard className="size-5 text-accent-500" aria-hidden="true" />
            <h3 className="text-base font-bold text-navy-950">Payment & Delivery</h3>
          </div>
          <div className="mt-3 space-y-3 text-sm text-slate-600">
            <div>
              <p className="text-xs font-medium uppercase text-slate-400">Payment Method</p>
              <p className="mt-0.5 font-medium text-navy-950">
                {PAYMENT_LABELS[order.paymentMethod]}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium uppercase text-slate-400">Delivery Method</p>
              <p className="mt-0.5 font-medium text-navy-950">
                {DELIVERY_LABELS[order.deliveryMethod]}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function Row({ label, value, labelClass = 'text-slate-600', valueClass = 'text-navy-950 font-medium' }) {
  return (
    <div className="flex justify-between">
      <span className={labelClass}>{label}</span>
      <span className={valueClass}>{value}</span>
    </div>
  )
}

export default OrderDetails