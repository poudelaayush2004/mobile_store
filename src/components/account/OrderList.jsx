import { useState } from 'react'
import { PackageSearch } from 'lucide-react'
import OrderCard from './OrderCard'
import { ORDER_STATUSES } from '../../utils/orderStatus'

const FILTERS = [
  { id: 'all', label: 'All Orders' },
  { id: 'processing', label: 'Processing' },
  { id: 'shipped', label: 'Shipped' },
  { id: 'delivered', label: 'Delivered' },
  { id: 'cancelled', label: 'Cancelled' },
]

function OrderList({ orders }) {
  const [filter, setFilter] = useState('all')

  const filtered =
    filter === 'all' ? orders : orders.filter((o) => o.status === filter)

  const counts = orders.reduce((acc, o) => {
    acc[o.status] = (acc[o.status] || 0) + 1
    return acc
  }, {})

  return (
    <div>
      {/* Filter tabs */}
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter orders by status">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            role="tab"
            aria-selected={filter === f.id}
            onClick={() => setFilter(f.id)}
            className={`inline-flex h-9 items-center gap-1.5 rounded-full px-4 text-sm font-medium transition-colors ${
              filter === f.id
                ? 'bg-navy-950 text-white'
                : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:text-navy-950 hover:ring-slate-300'
            }`}
          >
            {f.label}
            {f.id !== 'all' && counts[f.id] ? (
              <span
                className={`rounded-full px-1.5 text-xs font-bold ${
                  filter === f.id ? 'bg-white/20' : 'bg-slate-100 text-slate-500'
                }`}
              >
                {counts[f.id]}
              </span>
            ) : null}
          </button>
        ))}
      </div>

      {/* Orders */}
      <div className="mt-5 space-y-4">
        {filtered.length === 0 ? (
          <div className="rounded-2xl border-2 border-dashed border-slate-200 bg-white p-12 text-center">
            <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-slate-100">
              <PackageSearch className="size-6 text-slate-400" aria-hidden="true" />
            </div>
            <h3 className="mt-4 text-base font-semibold text-navy-950">No {filter !== 'all' ? ORDER_STATUSES[filter].label.toLowerCase() : ''} orders</h3>
            <p className="mt-1 text-sm text-slate-500">
              {filter === 'all'
                ? 'When you place an order, it will appear here.'
                : `You don't have any ${ORDER_STATUSES[filter].label.toLowerCase()} orders yet.`}
            </p>
          </div>
        ) : (
          filtered.map((order) => <OrderCard key={order.id} order={order} />)
        )}
      </div>
    </div>
  )
}

export default OrderList