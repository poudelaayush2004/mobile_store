import { useEffect, useState, useMemo, useRef } from 'react'
import { Eye, X, Search, ChevronDown } from 'lucide-react'
import useFocusTrap from '../../../hooks/useFocusTrap'
import adminOrders from '../../../data/adminOrders'
import { formatMoney, formatOrderDate, PAYMENT_LABELS, ORDER_STATUSES } from '../../../utils/orderStatus'
import StatusBadge from '../../../components/admin/StatusBadge'

const STATUS_OPTIONS = ['all', ...Object.keys(ORDER_STATUSES)]
const th = 'px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider'

function Orders() {
  const [selectedOrder, setSelectedOrder] = useState(null)
  const modalRef = useRef(null)
  useFocusTrap(modalRef, !!selectedOrder)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  useEffect(() => {
    if (!selectedOrder) return
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setSelectedOrder(null)
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [selectedOrder])

  const filtered = useMemo(() => adminOrders.filter((o) => {
    const q = search.toLowerCase()
    const matchesSearch = o.id.toLowerCase().includes(q) || o.customer.name.toLowerCase().includes(q) || o.customer.email.toLowerCase().includes(q)
    const matchesStatus = statusFilter === 'all' || o.status === statusFilter
    return matchesSearch && matchesStatus
  }), [search, statusFilter])

  return (
    <section className="space-y-6">
      <p className="text-sm" style={{ color: '#9FAEC1' }}>{filtered.length} of {adminOrders.length} orders</p>

      {/* Search & filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2" style={{ color: '#9FAEC1' }} aria-hidden="true" />
          <input
            type="text"
            placeholder="Search by order ID, customer name or email…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-11 w-full rounded-xl border bg-white pl-9 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-brand-200"
            style={{ borderColor: '#DDE5F0', color: '#35373F' }}
          />
        </div>
        <div className="relative">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="h-11 rounded-xl border bg-white pl-4 pr-9 text-sm focus:outline-none focus:ring-2 focus:ring-brand-200 appearance-none"
            style={{ borderColor: '#DDE5F0', color: '#35373F' }}
          >
            {STATUS_OPTIONS.map((s) => (
              <option key={s} value={s}>{s === 'all' ? 'All Statuses' : ORDER_STATUSES[s].label}</option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2" style={{ color: '#9FAEC1' }} />
        </div>
      </div>

      {/* Table */}
      <div className="rounded-2xl border border-neutral-100 bg-white shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead style={{ background: '#F5F7FA', borderBottom: '1px solid #DDE5F0' }}>
              <tr>
                {['Order ID','Customer','Date','Items','Amount','Status','Actions'].map((h) => (
                  <th key={h} className={th} style={{ color: '#9FAEC1' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan={7} className="px-6 py-12 text-center" style={{ color: '#9FAEC1' }}>No orders found</td></tr>
              ) : filtered.map((order) => (
                <tr
                  key={order.id}
                  className="transition-colors"
                  style={{ borderTop: '1px solid #DDE5F0' }}
                  onMouseEnter={(e) => e.currentTarget.style.background = '#F5F7FA'}
                  onMouseLeave={(e) => e.currentTarget.style.background = ''}
                >
                  <td className="px-6 py-4 font-mono text-sm font-medium" style={{ color: '#021234' }}>{order.id}</td>
                  <td className="px-6 py-4">
                    <div className="font-medium" style={{ color: '#021234' }}>{order.customer.name}</div>
                    <div className="text-xs" style={{ color: '#9FAEC1' }}>{order.customer.email}</div>
                  </td>
                  <td className="px-6 py-4 text-sm" style={{ color: '#5A6470' }}>{formatOrderDate(order.placedAt)}</td>
                  <td className="px-6 py-4 text-sm" style={{ color: '#5A6470' }}>{order.itemCount}</td>
                  <td className="px-6 py-4 font-medium" style={{ color: '#021234' }}>{formatMoney(order.total)}</td>
                  <td className="px-6 py-4"><StatusBadge status={order.status} variant="order" /></td>
                  <td className="px-6 py-4">
                    <button
                      type="button"
                      onClick={() => setSelectedOrder(order)}
                      className="flex size-9 items-center justify-center rounded-lg transition-colors hover:bg-neutral-50"
                      style={{ color: '#9FAEC1' }}
                      aria-label={`View order ${order.id}`}
                    >
                      <Eye className="size-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Order detail modal */}
      {selectedOrder && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: 'rgba(2,18,52,0.5)' }}
          onClick={() => setSelectedOrder(null)}
          role="dialog" aria-modal="true" aria-labelledby="order-detail-title"
        >
          <div ref={modalRef} className="w-full max-w-lg rounded-2xl bg-white shadow-xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
            {/* Header */}
            <div className="flex items-start justify-between px-6 py-4" style={{ borderBottom: '1px solid #DDE5F0' }}>
              <div>
                <h3 id="order-detail-title" className="font-bold font-mono" style={{ color: '#021234' }}>{selectedOrder.id}</h3>
                <p className="mt-0.5 text-sm" style={{ color: '#9FAEC1' }}>Placed on {formatOrderDate(selectedOrder.placedAt)}</p>
              </div>
              <div className="flex items-center gap-3">
                <StatusBadge status={selectedOrder.status} variant="order" />
                <button
                  type="button"
                  onClick={() => setSelectedOrder(null)}
                  className="flex size-8 items-center justify-center rounded-lg transition-colors hover:bg-neutral-50"
                  style={{ color: '#9FAEC1' }}
                  aria-label="Close"
                >
                  <X className="size-4" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="px-6">
              {/* Customer */}
              <div className="py-4" style={{ borderBottom: '1px solid #DDE5F0' }}>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider" style={{ color: '#A8B0BA' }}>Customer</p>
                <div className="flex items-center gap-3">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white" style={{ background: 'linear-gradient(135deg,#021234,#064BD4)' }}>
                    {selectedOrder.customer.name.split(' ').map((n) => n[0]).join('')}
                  </div>
                  <div>
                    <p className="text-sm font-semibold" style={{ color: '#021234' }}>{selectedOrder.customer.name}</p>
                    <p className="text-xs" style={{ color: '#9FAEC1' }}>{selectedOrder.customer.email}</p>
                    <p className="text-xs" style={{ color: '#9FAEC1' }}>{selectedOrder.customer.phone}</p>
                  </div>
                </div>
              </div>

              {/* Payment */}
              <div className="py-4" style={{ borderBottom: '1px solid #DDE5F0' }}>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider" style={{ color: '#A8B0BA' }}>Payment</p>
                <p className="text-sm font-medium" style={{ color: '#021234' }}>
                  {PAYMENT_LABELS[selectedOrder.paymentMethod] || selectedOrder.paymentMethod}
                </p>
              </div>

              {/* Summary */}
              <div className="py-4">
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider" style={{ color: '#A8B0BA' }}>Summary</p>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between" style={{ color: '#5A6470' }}>
                    <span>Items</span>
                    <span className="font-medium" style={{ color: '#021234' }}>{selectedOrder.itemCount}</span>
                  </div>
                  <div className="flex justify-between" style={{ color: '#5A6470' }}>
                    <span>Shipping</span>
                    <span className="font-medium" style={{ color: '#068C53' }}>Free</span>
                  </div>
                  <div className="flex justify-between pt-2 text-base font-bold" style={{ borderTop: '1px solid #DDE5F0', color: '#021234' }}>
                    <span>Total</span>
                    <span>{formatMoney(selectedOrder.total)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="flex justify-end px-6 py-4" style={{ borderTop: '1px solid #DDE5F0' }}>
              <button
                type="button"
                onClick={() => setSelectedOrder(null)}
                className="h-9 rounded-xl border px-4 text-sm font-medium transition-colors hover:bg-neutral-25"
                style={{ borderColor: '#DDE5F0', color: '#5A6470' }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default Orders
