/* ── Sales summary ──────────────────────────────────────────────────── */
export const salesSummary = {
  totalRevenue: 24500000,
  totalOrders: 1248,
  avgOrderValue: 19631,
  productsSold: 3842,
}

/* ── Daily sales (last 30 days) ────────────────────────────────────── */
export const dailySales = Array.from({ length: 30 }, (_, i) => ({
  date: new Date(Date.now() - (29 - i) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
  revenue: Math.floor(Math.random() * 150000) + 50000,
  orders: Math.floor(Math.random() * 50) + 15,
}))

/* ── Monthly sales (last 12 months) ───────────────────────────────── */
export const monthlySales = [
  { month: 'Sep', revenue: 3120000, orders: 984 },
  { month: 'Oct', revenue: 3280000, orders: 1032 },
  { month: 'Nov', revenue: 4150000, orders: 1312 },
  { month: 'Dec', revenue: 5240000, orders: 1684 },
  { month: 'Jan', revenue: 2980000, orders: 942 },
  { month: 'Feb', revenue: 3120000, orders: 988 },
  { month: 'Mar', revenue: 3640000, orders: 1156 },
  { month: 'Apr', revenue: 3890000, orders: 1234 },
  { month: 'May', revenue: 3710000, orders: 1178 },
  { month: 'Jun', revenue: 4210000, orders: 1324 },
  { month: 'Jul', revenue: 4580000, orders: 1441 },
  { month: 'Aug', revenue: 5020000, orders: 1562 },
]

/* ── Sales by category ────────────────────────────────────────────── */
export const salesByCategory = [
  { category: 'Smartphones', revenue: 12400000, orders: 412, productsSold: 892 },
  { category: 'Earphones', revenue: 3200000, orders: 287, productsSold: 654 },
  { category: 'AirPods', revenue: 2800000, orders: 198, productsSold: 412 },
  { category: 'Tablets', revenue: 2450000, orders: 145, productsSold: 298 },
  { category: 'Headphones', revenue: 2100000, orders: 124, productsSold: 287 },
  { category: 'Chargers', revenue: 1550000, orders: 82, productsSold: 1299 },
]

/* ── Sales by payment method ──────────────────────────────────────── */
export const salesByPayment = [
  { method: 'Cash on Delivery', revenue: 9800000, orders: 498, percentage: 40.0 },
  { method: 'eSewa', revenue: 6125000, orders: 312, percentage: 25.0 },
  { method: 'Khalti', revenue: 3675000, orders: 187, percentage: 15.0 },
  { method: 'Credit / Debit Card', revenue: 4900000, orders: 251, percentage: 20.0 },
]