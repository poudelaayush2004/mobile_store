import { salesSummary, monthlySales, salesByCategory, salesByPayment } from '../data/adminSales'
import adminOrders from '../data/adminOrders'
import adminProducts from '../data/adminProducts'
import adminCustomers from '../data/adminCustomers'

/* ── Report service – mock aggregations, ready for API swap ─────────── */

export async function getSalesReport(_range = '30d') {
  // return api.get(`/reports/sales?range=${range}`).then(r => r.data)
  return { summary: salesSummary, monthlySales, salesByCategory, salesByPayment }
}

export async function getInventoryReport() {
  // return api.get('/reports/inventory').then(r => r.data)
  const totalItems = adminProducts.reduce((sum, p) => sum + p.stock, 0)
  const lowStock = adminProducts.filter((p) => p.stock > 0 && p.stock <= 5).length
  const outOfStock = adminProducts.filter((p) => p.stock === 0).length
  const value = adminProducts.reduce((sum, p) => sum + p.stock * p.price, 0)
  return { totalItems, lowStock, outOfStock, value }
}

export async function getProductPerformanceReport() {
  // return api.get('/reports/products').then(r => r.data)
  return adminProducts
    .map((p) => ({ ...p, unitsSold: Math.floor(Math.random() * 300) + 10, revenue: Math.floor(Math.random() * 900000) + 50000 }))
    .sort((a, b) => b.revenue - a.revenue)
}

export async function getCustomerReport() {
  // return api.get('/reports/customers').then(r => r.data)
  return adminCustomers
}

export async function getOrderReport() {
  // return api.get('/reports/orders').then(r => r.data)
  return adminOrders
}

export async function getEmployeeReport() {
  // return api.get('/reports/employees').then(r => r.data)
  return { total: 6, active: 5, inactive: 1, avgAttendance: 95 }
}
