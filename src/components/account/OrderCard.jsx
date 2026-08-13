import { Link } from 'react-router-dom'
import { Package, ChevronRight } from 'lucide-react'
import { ORDER_STATUSES, formatOrderDate, formatMoney } from '../../utils/orderStatus'
import productImage from '../../data/productImage'

function OrderCard({ order }) {
  const status = ORDER_STATUSES[order.status]
  const itemCount = order.items.reduce((sum, i) => sum + i.quantity, 0)

  return (
    <Link
      to={`/orders/${order.id}`}
      className="block rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition-all hover:border-accent-200 hover:shadow-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2"
    >
      {/* Header row */}
      <div className="flex items-center justify-between gap-4">
        <div className="min-w-0">
          <p className="truncate text-sm font-bold text-navy-950">{order.id}</p>
          <p className="mt-0.5 text-xs text-slate-500">Placed on {formatOrderDate(order.placedAt)}</p>
        </div>
        <span
          className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${status.badge}`}
        >
          <span className={`size-1.5 rounded-full ${status.dot}`} aria-hidden="true" />
          {status.label}
        </span>
      </div>

      {/* Items preview */}
      <div className="mt-4 flex items-center gap-2">
        <div className="flex -space-x-2">
          {order.items.slice(0, 4).map((item) => (
            <img
              key={item.id}
              src={productImage(item)}
              alt={item.name}
              className="size-10 rounded-lg border-2 border-white bg-slate-50 object-cover"
            />
          ))}
        </div>
        <p className="truncate text-sm text-slate-600">
          {order.items.length === 1
            ? order.items[0].name
            : `${order.items[0].name} +${itemCount - order.items[0].quantity} more`}
        </p>
      </div>

      {/* Footer row */}
      <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <Package className="size-4 text-slate-400" aria-hidden="true" />
          {itemCount} item{itemCount !== 1 ? 's' : ''}
        </div>
        <div className="flex items-center gap-3">
          <span className="text-base font-bold text-navy-950">{formatMoney(order.total)}</span>
          <span className="flex size-7 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition-colors group-hover:bg-accent-50 group-hover:text-accent-600">
            <ChevronRight className="size-4" aria-hidden="true" />
          </span>
        </div>
      </div>
    </Link>
  )
}

export default OrderCard