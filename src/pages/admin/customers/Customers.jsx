import { useState, useMemo } from 'react'
import { Search } from 'lucide-react'
import adminCustomers from '../../../data/adminCustomers'
import { formatMoney, formatOrderDate } from '../../../utils/orderStatus'
import StatusBadge from '../../../components/admin/StatusBadge'

const th = 'px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider'

function Customers() {
  const [search, setSearch] = useState('')

  const filtered = useMemo(() => {
    const q = search.toLowerCase()
    if (!q) return adminCustomers
    return adminCustomers.filter(
      (c) => c.name.toLowerCase().includes(q) || c.email.toLowerCase().includes(q) || c.phone.toLowerCase().includes(q),
    )
  }, [search])

  return (
    <section className="space-y-6">
      <p className="text-sm" style={{ color: '#9FAEC1' }}>{filtered.length} of {adminCustomers.length} customers</p>

      {/* Search */}
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2" style={{ color: '#9FAEC1' }} aria-hidden="true" />
        <input
          type="text"
          placeholder="Search by name, email or phone…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="h-11 w-full rounded-xl border bg-white pl-9 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-brand-200"
          style={{ borderColor: '#DDE5F0', color: '#35373F' }}
        />
      </div>

      {/* Table */}
      <div className="rounded-2xl border border-neutral-100 bg-white shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead style={{ background: '#F5F7FA', borderBottom: '1px solid #DDE5F0' }}>
              <tr>
                {['Name','Email','Phone','Orders','Total Spent','Status','Joined'].map((h) => (
                  <th key={h} className={th} style={{ color: '#9FAEC1' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan={7} className="px-6 py-12 text-center" style={{ color: '#9FAEC1' }}>No customers found</td></tr>
              ) : filtered.map((customer) => (
                <tr
                  key={customer.id}
                  className="transition-colors"
                  style={{ borderTop: '1px solid #DDE5F0' }}
                  onMouseEnter={(e) => e.currentTarget.style.background = '#F5F7FA'}
                  onMouseLeave={(e) => e.currentTarget.style.background = ''}
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div
                        className="flex size-9 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white"
                        style={{ background: 'linear-gradient(135deg,#064BD4,#4286E5)' }}
                      >
                        {customer.name.split(' ').map((n) => n[0]).join('')}
                      </div>
                      <span className="font-medium" style={{ color: '#021234' }}>{customer.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm" style={{ color: '#5A6470' }}>{customer.email}</td>
                  <td className="px-6 py-4 text-sm" style={{ color: '#5A6470' }}>{customer.phone}</td>
                  <td className="px-6 py-4 text-sm" style={{ color: '#5A6470' }}>{customer.orders}</td>
                  <td className="px-6 py-4 font-medium" style={{ color: '#021234' }}>{formatMoney(customer.totalSpent)}</td>
                  <td className="px-6 py-4"><StatusBadge status={customer.status} variant="customer" /></td>
                  <td className="px-6 py-4 text-sm" style={{ color: '#5A6470' }}>{formatOrderDate(customer.joinedAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}

export default Customers
