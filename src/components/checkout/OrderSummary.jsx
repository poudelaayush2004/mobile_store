import { Tag } from 'lucide-react'

const DELIVERY_PRICES = {
  standard: { label: 'Free', price: 0, color: 'text-emerald-600' },
  express: { label: 'Rs. 665', price: 4.99, color: 'text-navy-950' },
  pickup: { label: 'Free', price: 0, color: 'text-emerald-600' },
}

function OrderSummary({ items, subtotal, discount, deliveryMethod = 'standard' }) {
  const delivery = DELIVERY_PRICES[deliveryMethod] || DELIVERY_PRICES.standard
  const total = subtotal + delivery.price

  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
      <h3 className="text-lg font-bold text-navy-950">Order Summary</h3>

      <ul className="mt-4 max-h-48 space-y-3 overflow-y-auto pr-1" role="list">
        {items.map((item) => (
          <li key={item.id} className="flex items-center gap-3 text-sm">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-[11px] font-bold text-slate-600">
              {item.quantity}x
            </span>
            <span className="min-w-0 flex-1 truncate text-slate-600">{item.name}</span>
            <span className="shrink-0 font-medium text-navy-950">
              Rs. {Math.round((item.price * item.quantity)).toLocaleString()}
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-4 h-px bg-slate-100" />

      <div className="mt-4 space-y-2.5 text-sm">
        <div className="flex justify-between text-slate-600">
          <span>Subtotal</span>
          <span className="font-medium text-navy-950">Rs. {Math.round(subtotal).toLocaleString()}</span>
        </div>

        {discount > 0 && (
          <div className="flex justify-between text-emerald-600">
            <span className="flex items-center gap-1.5">
              <Tag className="size-3.5" aria-hidden="true" />
              Discount
            </span>
            <span className="font-medium">-Rs. {Math.round(discount).toLocaleString()}</span>
          </div>
        )}

        <div className="flex justify-between text-slate-600">
          <span>Shipping</span>
          <span className={`font-medium ${delivery.color}`}>{delivery.label}</span>
        </div>

        <div className="h-px bg-slate-100" />

        <div className="flex justify-between text-base font-bold text-navy-950">
          <span>Total</span>
          <span>Rs. {Math.round(total).toLocaleString()}</span>
        </div>
      </div>
    </div>
  )
}

export default OrderSummary