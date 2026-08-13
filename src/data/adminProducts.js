import products from './products.js'

/* ── Enrich products with admin-specific fields ───────────────────────── */
const adminProducts = products.map((p) => {
  const isInStock = p.inStock

  let status = 'active'
  let stock = 0

  if (!isInStock) {
    status = 'out_of_stock'
    stock = 0
  } else {
    // Random stock between 5 and 150 for in-stock products
    stock = Math.floor(Math.random() * 146) + 5
  }

  // Make 2 in-stock products draft (Pixel 10 Pro, iPad Air M2)
  if (p.id === 3 || p.id === 14) {
    status = 'draft'
  }

  // Generate SKU
  const brandPrefix = p.brand.substring(0, 3).toUpperCase()
  const categoryPrefix = p.category.substring(0, 3).toUpperCase()
  const sku = `${brandPrefix}-${categoryPrefix}-${String(p.id).padStart(4, '0')}`

  // Created date: random date in last 6 months
  const now = Date.now()
  const sixMonthsAgo = now - 180 * 24 * 60 * 60 * 1000
  const createdAt = new Date(sixMonthsAgo + Math.random() * (now - sixMonthsAgo)).toISOString()

  return {
    ...p,
    stock,
    status,
    sku,
    createdAt,
  }
})

export default adminProducts

/* ── Product status label map ─────────────────────────────────────────── */
export const PRODUCT_STATUSES = {
  active: { label: 'Active', badge: 'bg-emerald-50 text-emerald-700', dot: 'bg-emerald-500' },
  draft: { label: 'Draft', badge: 'bg-amber-50 text-amber-700', dot: 'bg-amber-500' },
  out_of_stock: { label: 'Out of Stock', badge: 'bg-red-50 text-red-600', dot: 'bg-red-500' },
}