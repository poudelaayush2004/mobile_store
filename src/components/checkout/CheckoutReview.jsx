import { CreditCard, Wallet, Banknote, Smartphone } from 'lucide-react'

const PAYMENT_ICONS = {
  cod: Banknote,
  esewa: Smartphone,
  khalti: Wallet,
  card: CreditCard,
}

const PAYMENT_LABELS = {
  cod: 'Cash on Delivery',
  esewa: 'eSewa',
  khalti: 'Khalti',
  card: 'Credit / Debit Card',
}

const DELIVERY_LABELS = {
  standard: { title: 'Standard Delivery', eta: '3-5 business days' },
  express: { title: 'Express Delivery', eta: '1-2 business days' },
  pickup: { title: 'Store Pickup', eta: 'Ready in 2 hours' },
}

function CheckoutReview({
  customer,
  address,
  deliveryMethod,
  paymentMethod,
  items,
  subtotal,
  discount,
  shipping,
  total,
  onBack,
  onPlaceOrder,
  isSubmitting,
}) {
  const PaymentIcon = PAYMENT_ICONS[paymentMethod]
  const delivery = DELIVERY_LABELS[deliveryMethod] || DELIVERY_LABELS.standard

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-navy-950">Review Your Order</h2>
        <p className="mt-1 text-sm text-slate-500">Please review the details below before placing your order.</p>
      </div>

      <ReviewSection title="Customer Information" step={1}>
        <div className="space-y-1 text-sm text-slate-600">
          <p className="font-medium text-navy-950">
            {customer.firstName} {customer.lastName}
          </p>
          <p>{customer.email}</p>
          <p>{customer.phone}</p>
        </div>
      </ReviewSection>

      <ReviewSection title="Shipping Address" step={2}>
        <div className="text-sm text-slate-600">
          <p className="font-medium text-navy-950">
            {address.firstName} {address.lastName}
          </p>
          <p>{address.addressLine1}</p>
          {address.addressLine2 && <p>{address.addressLine2}</p>}
          <p>
            {address.city}, {address.state} {address.zipCode}
          </p>
          <p>{address.country}</p>
          <p className="mt-1">{address.phone}</p>
        </div>
      </ReviewSection>

      <ReviewSection title="Delivery Method" step={3}>
        <div className="text-sm text-slate-600">
          <p className="font-medium text-navy-950">{delivery.title}</p>
          <p>{delivery.eta}</p>
          <p>
            Shipping:{' '}
            <span className={shipping === 0 ? 'font-medium text-emerald-600' : 'font-medium text-navy-950'}>
              {shipping === 0 ? 'Free' : `Rs. ${Math.round(shipping * 133).toLocaleString()}`}
            </span>
          </p>
        </div>
      </ReviewSection>

      <ReviewSection title="Payment Method" step={4}>
        <div className="flex items-center gap-2 text-sm text-slate-600">
          {PaymentIcon && <PaymentIcon className="size-4 text-slate-400" aria-hidden="true" />}
          <span className="font-medium text-navy-950">{PAYMENT_LABELS[paymentMethod]}</span>
        </div>
        {paymentMethod === 'cod' && <p className="mt-1 text-xs text-slate-500">Payment due on delivery</p>}
      </ReviewSection>

      <ReviewSection title="Order Items">
        <ul className="space-y-2" role="list">
          {items.map((item) => (
            <li key={item.id} className="flex items-center justify-between gap-4 text-sm">
              <div className="min-w-0 flex-1">
                <p className="truncate text-navy-950">{item.name}</p>
                <p className="text-xs text-slate-500">Qty: {item.quantity}</p>
              </div>
              <span className="shrink-0 font-medium text-navy-950">
                Rs. {Math.round((item.price * item.quantity)).toLocaleString()}
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-3 h-px bg-slate-100" />

        <div className="mt-3 space-y-1.5 text-sm">
          <div className="flex justify-between text-slate-600">
            <span>Subtotal</span>
            <span className="font-medium text-navy-950">Rs. {Math.round(subtotal).toLocaleString()}</span>
          </div>
          {discount > 0 && (
            <div className="flex justify-between text-emerald-600">
              <span>Discount</span>
              <span className="font-medium">-Rs. {Math.round(discount).toLocaleString()}</span>
            </div>
          )}
          <div className="flex justify-between text-slate-600">
            <span>Shipping</span>
            <span className={shipping === 0 ? 'font-medium text-emerald-600' : 'font-medium text-navy-950'}>
              {shipping === 0 ? 'Free' : `Rs. ${Math.round(shipping).toLocaleString()}`}
            </span>
          </div>
          <div className="h-px bg-slate-100" />
          <div className="flex justify-between text-base font-bold text-navy-950">
            <span>Total</span>
            <span>Rs. {Math.round(total).toLocaleString()}</span>
          </div>
        </div>
      </ReviewSection>

      <div className="flex items-center justify-between pt-2">
        <button
          type="button"
          onClick={onBack}
          disabled={isSubmitting}
          className="h-11 rounded-xl border border-slate-300 bg-white px-8 text-sm font-semibold text-slate-700 transition-colors hover:border-navy-950 hover:text-navy-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2 disabled:opacity-50"
        >
          Back
        </button>
        <button
          type="button"
          onClick={onPlaceOrder}
          disabled={isSubmitting}
          className="h-11 rounded-xl bg-accent-600 px-8 text-sm font-semibold text-white transition-colors hover:bg-accent-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2 disabled:opacity-50"
        >
          {isSubmitting ? 'Placing Order...' : 'Place Order'}
        </button>
      </div>
    </div>
  )
}

function ReviewSection({ title, step, children }) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-5">
      <div className="flex items-center gap-2">
        {step && (
          <span className="flex size-6 items-center justify-center rounded-full bg-navy-950 text-xs font-bold text-white">
            {step}
          </span>
        )}
        <h4 className="text-sm font-bold text-navy-950">{title}</h4>
      </div>
      <div className="mt-3">{children}</div>
    </div>
  )
}

export default CheckoutReview