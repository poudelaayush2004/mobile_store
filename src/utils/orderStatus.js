export const ORDER_STATUSES = {
  processing: { label: 'Processing', badge: 'bg-amber-50 text-amber-700', dot: 'bg-amber-500' },
  shipped: { label: 'Shipped', badge: 'bg-blue-50 text-blue-700', dot: 'bg-blue-500' },
  delivered: { label: 'Delivered', badge: 'bg-emerald-50 text-emerald-700', dot: 'bg-emerald-500' },
  cancelled: { label: 'Cancelled', badge: 'bg-red-50 text-red-600', dot: 'bg-red-500' },
}

export const DELIVERY_LABELS = {
  standard: 'Standard Delivery',
  express: 'Express Delivery',
  pickup: 'Store Pickup',
}

export const PAYMENT_LABELS = {
  cod: 'Cash on Delivery',
  esewa: 'eSewa',
  khalti: 'Khalti',
  card: 'Credit / Debit Card',
}

export function formatOrderDate(iso) {
  return new Date(iso).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export function formatMoney(value) {
  return `Rs. ${Math.round(value).toLocaleString()}`
}
