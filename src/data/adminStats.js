import { formatMoney } from '../utils/orderStatus'

/* ── Top-level statistic cards ──────────────────────────────────────── */
export const dashboardStats = {
  totalSales: { value: 2450000, change: 12.5, comparison: 'vs last month' },
  totalOrders: { value: 1248, change: 8.2, comparison: 'vs last month' },
  totalProducts: { value: 486, sub: '24 low stock', comparison: 'this month' },
  totalCustomers: { value: 3842, change: 15.4, comparison: 'vs last month' },
}

/* ── Sales overview (switchable ranges) ────────────────────────────── */
// value unit: Rupees
export const salesOverview = {
  '7d': {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    revenue: [182000, 215000, 198000, 243000, 276000, 312000, 289000],
    orders: [62, 74, 68, 81, 94, 108, 99],
  },
  '30d': {
    labels: ['W1', 'W2', 'W3', 'W4'],
    revenue: [1180000, 1320000, 1245000, 1410000],
    orders: [402, 448, 421, 476],
  },
  '3m': {
    labels: ['Jun', 'Jul', 'Aug'],
    revenue: [4210000, 4580000, 5020000],
    orders: [1324, 1441, 1562],
  },
  '12m': {
    labels: ['Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
    revenue: [3120000, 3280000, 4150000, 5240000, 2980000, 3120000, 3640000, 3890000, 3710000, 4210000, 4580000, 5020000],
    orders: [984, 1032, 1312, 1684, 942, 988, 1156, 1234, 1178, 1324, 1441, 1562],
  },
}

/* ── Best-selling products ──────────────────────────────────────────── */
export const bestSellers = [
  { id: 1, name: 'iPhone 17 Pro Max', category: 'Smartphones', brand: 'Apple', unitsSold: 156, revenue: 28859844 },
  { id: 2, name: 'Galaxy S26 Ultra', category: 'Smartphones', brand: 'Samsung', unitsSold: 112, revenue: 17919888 },
  { id: 3, name: 'AirPods Pro 2nd Gen', category: 'Earphones', brand: 'Apple', unitsSold: 312, revenue: 10919688 },
  { id: 4, name: 'iPad Pro M4', category: 'Tablets', brand: 'Apple', unitsSold: 76, revenue: 11399924 },
  { id: 5, name: 'WH-1000XM5', category: 'Headphones', brand: 'Sony', unitsSold: 143, revenue: 5719857 },
]

/* ── Low stock alert ───────────────────────────────────────────────── */
export const lowStock = [
  { id: 1, name: 'iPhone 17 Pro', stock: 2 },
  { id: 2, name: 'Galaxy S26', stock: 3 },
  { id: 3, name: 'AirPods Pro', stock: 4 },
  { id: 4, name: '65W Charger', stock: 5 },
]

export function formatStatValue(n) {
  return `Rs. ${Math.round(n).toLocaleString()}`
}

export { formatMoney }
