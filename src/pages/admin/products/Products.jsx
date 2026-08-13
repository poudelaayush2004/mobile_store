import { useEffect, useState, useMemo, useRef } from 'react'
import { Link } from 'react-router-dom'
import { PlusCircle, Search, Filter, Eye, Edit, Trash2, ChevronDown } from 'lucide-react'
import productImage from '../../../data/productImage'
import { formatMoney } from '../../../utils/orderStatus'
import useAdminProductStore from '../../../store/adminProductStore'
import StatusBadge from '../../../components/admin/StatusBadge'
import Button from '../../../components/ui/Button'
import useFocusTrap from '../../../hooks/useFocusTrap'
import { toast } from '../../../components/ui/Toast'

const CATEGORIES = ['smartphones','earphones','airpods','tablets','headphones','chargers']

const th = 'px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider'
const inputCls = 'h-11 w-full rounded-xl border bg-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-200'

function Products() {
  const [search, setSearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [deleteConfirm, setDeleteConfirm] = useState(null)
  const products = useAdminProductStore((state) => state.products)
  const deleteProduct = useAdminProductStore((state) => state.deleteProduct)
  const deleteModalRef = useRef(null)
  useFocusTrap(deleteModalRef, !!deleteConfirm)

  useEffect(() => {
    if (!deleteConfirm) return
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setDeleteConfirm(null)
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [deleteConfirm])

  const filteredProducts = useMemo(() => products.filter((p) => {
    const q = search.toLowerCase()
    const matchesSearch = p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q)
    const matchesCategory = categoryFilter === 'all' || p.category === categoryFilter
    return matchesSearch && matchesCategory
  }), [products, search, categoryFilter])

  return (
    <section className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: '#021234' }}>Products</h1>
          <p className="mt-1 text-sm" style={{ color: '#9FAEC1' }}>
            {filteredProducts.length} of {products.length} products
          </p>
        </div>
        <Button to="/admin/products/add" variant="accent">
          <PlusCircle className="size-4" aria-hidden="true" />
          Add Product
        </Button>
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2" style={{ color: '#9FAEC1' }} aria-hidden="true" />
          <input
            type="text"
            placeholder="Search by name, brand, SKU…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className={`${inputCls} pl-9 pr-4`}
            style={{ borderColor: '#DDE5F0', color: '#35373F' }}
          />
        </div>
        <div className="relative">
          <Filter className="absolute left-3 top-1/2 size-4 -translate-y-1/2" style={{ color: '#9FAEC1' }} aria-hidden="true" />
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="h-11 rounded-xl border bg-white pl-9 pr-9 text-sm focus:outline-none focus:ring-2 focus:ring-brand-200 appearance-none"
            style={{ borderColor: '#DDE5F0', color: '#35373F' }}
          >
            <option value="all">All Categories</option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>{cat.charAt(0).toUpperCase() + cat.slice(1)}</option>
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
                {['Image','Product','Category','Price','Stock','Status','Actions'].map((h) => (
                  <th key={h} className={th} style={{ color: '#9FAEC1' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody style={{ borderTop: 'none' }}>
              {filteredProducts.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center" style={{ color: '#9FAEC1' }}>No products found</td>
                </tr>
              ) : filteredProducts.map((product) => (
                <tr
                  key={product.id}
                  className="transition-colors"
                  style={{ borderTop: '1px solid #DDE5F0' }}
                  onMouseEnter={(e) => e.currentTarget.style.background = '#F5F7FA'}
                  onMouseLeave={(e) => e.currentTarget.style.background = ''}
                >
                  <td className="px-6 py-4">
                    <img src={productImage(product)} alt={product.name} className="size-12 rounded-lg object-cover" style={{ outline: '1px solid #DDE5F0' }} />
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-medium" style={{ color: '#021234' }}>{product.name}</div>
                    <div className="text-sm" style={{ color: '#9FAEC1' }}>{product.brand}</div>
                    <div className="text-xs font-mono" style={{ color: '#A8B0BA' }}>{product.sku}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium" style={{ background: '#EDF3FC', color: '#064BD4' }}>
                      {product.category.charAt(0).toUpperCase() + product.category.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-medium" style={{ color: '#021234' }}>{formatMoney(product.price)}</div>
                    {product.originalPrice > product.price && (
                      <div className="text-sm line-through" style={{ color: '#A8B0BA' }}>{formatMoney(product.originalPrice)}</div>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-medium" style={{ color: product.stock === 0 ? '#EF4444' : product.stock <= 5 ? '#FBB91E' : '#021234' }}>
                      {product.stock}
                    </span>
                  </td>
                  <td className="px-6 py-4"><StatusBadge status={product.status} variant="product" /></td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1">
                      <Link
                        to={`/products/${product.id}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex size-9 items-center justify-center rounded-lg transition-colors hover:bg-neutral-50"
                        style={{ color: '#9FAEC1' }}
                        aria-label="View in store"
                      >
                        <Eye className="size-4" />
                      </Link>
                      <Link
                        to={`/admin/products/${product.id}/edit`}
                        className="flex size-9 items-center justify-center rounded-lg transition-colors hover:bg-neutral-50"
                        style={{ color: '#9FAEC1' }}
                        aria-label="Edit product"
                      >
                        <Edit className="size-4" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => setDeleteConfirm(product.id)}
                        className="flex size-9 items-center justify-center rounded-lg transition-colors hover:bg-red-50"
                        style={{ color: '#EF4444' }}
                        aria-label="Delete product"
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Delete dialog */}
      {deleteConfirm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: 'rgba(2,18,52,0.5)' }}
          onClick={() => setDeleteConfirm(null)}
          role="dialog" aria-modal="true" aria-labelledby="delete-title"
        >
          <div ref={deleteModalRef} className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl" onClick={(e) => e.stopPropagation()}>
            <h3 id="delete-title" className="text-base font-bold" style={{ color: '#021234' }}>Delete product?</h3>
            <p className="mt-2 text-sm" style={{ color: '#9FAEC1' }}>This action cannot be undone. The product will be permanently removed.</p>
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setDeleteConfirm(null)}
                className="h-11 rounded-xl border px-4 text-sm font-semibold transition-colors hover:bg-neutral-25"
                style={{ borderColor: '#DDE5F0', color: '#35373F' }}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  deleteProduct(deleteConfirm)
                  toast.success('Product deleted successfully.')
                  setDeleteConfirm(null)
                }}
                className="h-11 rounded-xl px-4 text-sm font-semibold text-white transition-colors hover:opacity-90"
                style={{ background: '#EF4444' }}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default Products
