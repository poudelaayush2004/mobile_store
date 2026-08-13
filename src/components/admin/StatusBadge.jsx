import { ORDER_STATUSES } from '../../utils/orderStatus'
import { PRODUCT_STATUSES } from '../../data/adminProducts'
import { CUSTOMER_STATUSES } from '../../data/adminCustomers'

const STATUS_MAPS = {
  order: ORDER_STATUSES,
  product: PRODUCT_STATUSES,
  customer: CUSTOMER_STATUSES,
}

function StatusBadge({ status, variant = 'order' }) {
  const map = STATUS_MAPS[variant]
  const config = map?.[status]

  if (!config) return null

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ${config.badge}`}
    >
      <span className={`size-1.5 rounded-full ${config.dot}`} aria-hidden="true" />
      {config.label}
    </span>
  )
}

export default StatusBadge