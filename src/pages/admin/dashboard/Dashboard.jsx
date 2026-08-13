import { IndianRupee, ShoppingCart, Package, Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell, Legend,
} from 'recharts'
import StatCard from '../../../components/admin/StatCard'
import adminOrders from '../../../data/adminOrders'
import { formatMoney, formatOrderDate } from '../../../utils/orderStatus'
import StatusBadge from '../../../components/admin/StatusBadge'
import adminProducts from '../../../data/adminProducts'

const salesData = [
  { month: 'Jan', sales: 45200 },
  { month: 'Feb', sales: 52100 },
  { month: 'Mar', sales: 48900 },
  { month: 'Apr', sales: 61300 },
  { month: 'May', sales: 55600 },
  { month: 'Jun', sales: 67800 },
]

const ordersByStatus = [
  { status: 'Processing', count: 23, fill: '#FBB91E' },
  { status: 'Shipped',    count: 45, fill: '#0864E5' },
  { status: 'Delivered',  count: 156, fill: '#068C53' },
  { status: 'Cancelled',  count: 8,  fill: '#EF4444' },
]

const categoryData = [
  { category: 'Smartphones', value: 4 },
  { category: 'Earphones',   value: 4 },
  { category: 'AirPods',     value: 3 },
  { category: 'Tablets',     value: 4 },
  { category: 'Headphones',  value: 4 },
  { category: 'Chargers',    value: 5 },
]

const PIE_COLORS = ['#064BD4', '#0864E5', '#4286E5', '#88B7F4', '#00A9D9', '#8642B1']

const tooltipStyle = {
  backgroundColor: '#fff',
  border: '1px solid #DDE5F0',
  borderRadius: '8px',
  boxShadow: '0 4px 12px rgba(2,18,52,0.08)',
}

const axisStyle = { fontSize: 12, fill: '#9FAEC1' }

function SalesOverviewChart() {
  return (
    <div className="rounded-2xl border border-neutral-100 bg-white p-6 shadow-sm">
      <h3 className="text-base font-bold" style={{ color: '#021234' }}>Sales Overview (6 months)</h3>
      <div className="mt-4 h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={salesData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="salesGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor="#064BD4" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#064BD4" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#DDE5F0" vertical={false} />
            <XAxis dataKey="month" tick={axisStyle} axisLine={false} tickLine={false} />
            <YAxis tick={axisStyle} axisLine={false} tickLine={false} tickFormatter={(v) => `Rs. ${(v / 100000).toFixed(0)}L`} />
            <Tooltip contentStyle={tooltipStyle} formatter={(v) => [`Rs. ${Math.round(v).toLocaleString()}`, 'Sales']} />
            <Area type="monotone" dataKey="sales" stroke="#064BD4" strokeWidth={2} fillOpacity={1} fill="url(#salesGradient)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

function OrdersByStatusChart() {
  return (
    <div className="rounded-2xl border border-neutral-100 bg-white p-6 shadow-sm">
      <h3 className="text-base font-bold" style={{ color: '#021234' }}>Orders by Status</h3>
      <div className="mt-4 h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={ordersByStatus} layout="vertical" margin={{ top: 10, right: 30, left: 10, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#DDE5F0" horizontal={false} />
            <XAxis type="number" tick={axisStyle} axisLine={false} tickLine={false} />
            <YAxis type="category" dataKey="status" tick={axisStyle} axisLine={false} tickLine={false} width={100} />
            <Tooltip contentStyle={tooltipStyle} />
            <Bar dataKey="count" radius={[0, 4, 4, 0]}>
              {ordersByStatus.map((entry, i) => <Cell key={i} fill={entry.fill} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

function ProductCategoriesChart() {
  return (
    <div className="rounded-2xl border border-neutral-100 bg-white p-6 shadow-sm">
      <h3 className="text-base font-bold" style={{ color: '#021234' }}>Products by Category</h3>
      <div className="mt-4 h-64">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={categoryData} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={2} dataKey="value" nameKey="category">
              {categoryData.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
            </Pie>
            <Tooltip contentStyle={tooltipStyle} formatter={(v) => [`${v} products`, 'Count']} />
            <Legend formatter={(value) => <span style={{ fontSize: 12, color: '#5A6470' }}>{value}</span>} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

function RecentOrders() {
  const recent = adminOrders.slice(0, 5)
  return (
    <div className="rounded-2xl border border-neutral-100 bg-white shadow-sm overflow-hidden">
      <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-100">
        <h3 className="text-base font-bold" style={{ color: '#021234' }}>Recent Orders</h3>
        <a href="/admin/orders" className="text-xs font-medium transition-colors hover:opacity-80" style={{ color: '#064BD4' }}>View all</a>
      </div>
      <div className="divide-y divide-neutral-100">
        {recent.map((order) => (
          <div key={order.id} className="flex items-center justify-between gap-4 px-6 py-3">
            <div className="min-w-0">
              <p className="text-sm font-medium font-mono" style={{ color: '#021234' }}>{order.id}</p>
              <p className="text-xs truncate" style={{ color: '#9FAEC1' }}>{order.customer.name} · {formatOrderDate(order.placedAt)}</p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <StatusBadge status={order.status} variant="order" />
              <span className="text-sm font-semibold" style={{ color: '#021234' }}>{formatMoney(order.total)}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function BestSellersAndLowStock() {
  const bestSellers = [...adminProducts].sort((a, b) => b.price - a.price).slice(0, 5)
  const lowStock = adminProducts.filter((product) => product.stock <= 5).slice(0, 5)
  return <div className="grid gap-6 lg:grid-cols-2"><div className="overflow-hidden rounded-2xl border border-neutral-100 bg-white shadow-sm"><div className="flex items-center justify-between border-b border-neutral-100 px-6 py-4"><h3 className="font-bold text-[#021234]">Best Sellers</h3><Link to="/admin/products" className="text-xs font-semibold text-[#064BD4]">View products</Link></div><div className="divide-y divide-neutral-100">{bestSellers.map((product, index) => <div key={product.id} className="flex items-center gap-3 px-6 py-3"><span className="w-5 text-sm font-bold text-slate-400">{index + 1}</span><div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold text-[#021234]">{product.name}</p><p className="text-xs text-slate-400">{product.brand}</p></div><span className="text-sm font-bold text-[#064BD4]">Rs. {product.price.toLocaleString()}</span></div>)}</div></div><div className="overflow-hidden rounded-2xl border border-neutral-100 bg-white shadow-sm"><div className="flex items-center justify-between border-b border-neutral-100 px-6 py-4"><h3 className="font-bold text-[#021234]">Low Stock</h3><Link to="/admin/inventory" className="text-xs font-semibold text-[#064BD4]">Manage inventory</Link></div><div className="divide-y divide-neutral-100">{lowStock.length ? lowStock.map((product) => <div key={product.id} className="flex items-center justify-between gap-3 px-6 py-3"><div><p className="text-sm font-semibold text-[#021234]">{product.name}</p><p className="text-xs text-slate-400">SKU: {product.sku}</p></div><span className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-bold text-amber-700">{product.stock} left</span></div>) : <p className="px-6 py-8 text-sm text-slate-400">No low-stock products.</p>}</div></div></div>
}

function Dashboard() {
  return (
    <section className="space-y-6">
      <p className="text-sm" style={{ color: '#9FAEC1' }}>Overview of your store performance</p>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total Sales"     value="Rs. 4,40,79,700" change="+12.5%" trend="up"      icon={<IndianRupee className="size-5" />} color="accent" />
        <StatCard title="Total Orders"    value="1,332"    change="+8.2%"  trend="up"      icon={<ShoppingCart className="size-5" />} color="blue" />
        <StatCard title="Total Products"  value="24"       change="—"      trend="neutral" icon={<Package className="size-5" />} color="amber" />
        <StatCard title="Total Customers" value="1,247"    change="+5.1%"  trend="up"      icon={<Users className="size-5" />} color="emerald" />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <SalesOverviewChart />
        <OrdersByStatusChart />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <ProductCategoriesChart />
        <RecentOrders />
      </div>
      <BestSellersAndLowStock />
    </section>
  )
}

export default Dashboard
