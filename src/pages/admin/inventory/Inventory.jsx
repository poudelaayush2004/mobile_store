import { useMemo, useRef, useState } from 'react'
import { AlertTriangle, Boxes, IndianRupee, PackageX, Pencil, Search, X } from 'lucide-react'
import useAdminProductStore from '../../../store/adminProductStore'
import useFocusTrap from '../../../hooks/useFocusTrap'
import { formatMoney, formatOrderDate } from '../../../utils/orderStatus'
import { toast } from '../../../components/ui/Toast'

const MINIMUM_STOCK = 5

function stockStatus(stock) {
  if (stock <= 0) return { label: 'Out of Stock', className: 'bg-red-50 text-red-700' }
  if (stock <= MINIMUM_STOCK) return { label: 'Low Stock', className: 'bg-amber-50 text-amber-700' }
  return { label: 'In Stock', className: 'bg-emerald-50 text-emerald-700' }
}

function MetricCard({ title, value, icon: Icon, color }) {
  return <div className="rounded-2xl border border-neutral-100 bg-white p-5 shadow-sm"><div className="flex items-start justify-between"><div><p className="text-sm font-medium text-slate-500">{title}</p><p className="mt-2 text-2xl font-bold text-[#021234]">{value}</p></div><span className={`flex size-11 items-center justify-center rounded-xl ${color}`}><Icon className="size-5" /></span></div></div>
}

function Inventory() {
  const products = useAdminProductStore((state) => state.products)
  const setStock = useAdminProductStore((state) => state.setStock)
  const [search, setSearch] = useState('')
  const [adjusting, setAdjusting] = useState(null)
  const [stock, setStockValue] = useState('')
  const modalRef = useRef(null)
  useFocusTrap(modalRef, Boolean(adjusting))

  const metrics = useMemo(() => ({
    total: products.reduce((sum, product) => sum + product.stock, 0),
    low: products.filter((product) => product.stock > 0 && product.stock <= MINIMUM_STOCK).length,
    out: products.filter((product) => product.stock <= 0).length,
    value: products.reduce((sum, product) => sum + product.price * product.stock, 0),
  }), [products])
  const filtered = products.filter((product) => `${product.name} ${product.sku} ${product.category}`.toLowerCase().includes(search.toLowerCase()))
  const closeModal = () => { setAdjusting(null); setStockValue('') }
  const openAdjust = (product) => { setAdjusting(product); setStockValue(String(product.stock)) }
  const saveStock = (event) => { event.preventDefault(); const amount = Math.max(0, Math.floor(Number(stock))); if (Number.isFinite(amount)) { setStock(adjusting.id, amount); toast.success('Stock updated successfully.') } else { toast.error('Enter a valid stock quantity.') }; closeModal() }

  return <section className="space-y-6">
    <div><h1 className="text-2xl font-bold text-[#021234]">Inventory</h1><p className="mt-1 text-sm text-[#9FAEC1]">Monitor availability and adjust product stock levels.</p></div>
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <MetricCard title="Total Items" value={metrics.total.toLocaleString()} icon={Boxes} color="bg-blue-50 text-blue-700" />
      <MetricCard title="Low Stock" value={metrics.low} icon={AlertTriangle} color="bg-amber-50 text-amber-600" />
      <MetricCard title="Out of Stock" value={metrics.out} icon={PackageX} color="bg-red-50 text-red-600" />
      <MetricCard title="Inventory Value" value={formatMoney(metrics.value)} icon={IndianRupee} color="bg-emerald-50 text-emerald-600" />
    </div>
    <div className="relative max-w-sm"><Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" /><input value={search} onChange={(event) => setSearch(event.target.value)} className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-9 pr-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100" placeholder="Search inventory" /></div>
    <div className="overflow-hidden rounded-2xl border border-neutral-100 bg-white shadow-sm"><div className="overflow-x-auto"><table className="w-full min-w-[920px]"><thead className="bg-[#F5F7FA] text-left text-xs font-semibold uppercase tracking-wider text-[#9FAEC1]"><tr>{['Product', 'SKU', 'Category', 'Current Stock', 'Minimum Stock', 'Status', 'Last Updated', 'Action'].map((heading) => <th key={heading} className="px-5 py-3">{heading}</th>)}</tr></thead><tbody>{filtered.map((product) => { const status = stockStatus(product.stock); return <tr key={product.id} className="border-t border-[#DDE5F0] hover:bg-slate-50"><td className="px-5 py-4 font-semibold text-[#021234]">{product.name}<span className="mt-0.5 block text-xs font-normal text-slate-400">{product.brand}</span></td><td className="px-5 py-4 font-mono text-xs text-slate-600">{product.sku}</td><td className="px-5 py-4 text-sm capitalize text-slate-600">{product.category}</td><td className="px-5 py-4 text-sm font-bold text-[#021234]">{product.stock}</td><td className="px-5 py-4 text-sm text-slate-600">{MINIMUM_STOCK}</td><td className="px-5 py-4"><span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${status.className}`}>{status.label}</span></td><td className="px-5 py-4 text-sm text-slate-500">{formatOrderDate(product.updatedAt || product.createdAt)}</td><td className="px-5 py-4"><button type="button" onClick={() => openAdjust(product)} className="inline-flex h-9 items-center gap-1.5 rounded-lg px-3 text-sm font-semibold text-[#064BD4] hover:bg-blue-50"><Pencil className="size-3.5" />Adjust</button></td></tr> })}{filtered.length === 0 && <tr><td colSpan={8} className="px-6 py-12 text-center text-sm text-slate-400">No inventory items found.</td></tr>}</tbody></table></div></div>
    {adjusting && <div role="dialog" aria-modal="true" aria-labelledby="stock-modal-title" onClick={closeModal} className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/45 p-4"><div ref={modalRef} onClick={(event) => event.stopPropagation()} className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"><div className="mb-5 flex items-start justify-between"><div><h2 id="stock-modal-title" className="text-lg font-bold text-[#021234]">Adjust stock</h2><p className="mt-1 text-sm text-slate-500">{adjusting.name}</p></div><button type="button" onClick={closeModal} className="rounded-lg p-1 text-slate-400 hover:bg-slate-100" aria-label="Close"><X className="size-5" /></button></div><form onSubmit={saveStock}><label htmlFor="stock-count" className="mb-1.5 block text-sm font-medium text-slate-800">Current stock quantity</label><input id="stock-count" autoFocus min="0" step="1" type="number" value={stock} onChange={(event) => setStockValue(event.target.value)} className="h-11 w-full rounded-xl border border-slate-200 px-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100" /><div className="mt-6 flex justify-end gap-3"><button type="button" onClick={closeModal} className="h-10 rounded-xl border border-slate-200 px-4 text-sm font-semibold text-slate-600">Cancel</button><button type="submit" className="h-10 rounded-xl bg-[#064BD4] px-4 text-sm font-semibold text-white hover:bg-[#053ba8]">Save stock</button></div></form></div></div>}
  </section>
}

export default Inventory
