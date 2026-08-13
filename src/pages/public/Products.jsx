import { useEffect, useMemo, useState } from 'react'
import { Package, Sparkles, Zap } from 'lucide-react'
import { motion } from 'framer-motion'

import useProductStore, { PRODUCTS_PER_PAGE } from '../../store/productStore'
import { filterProducts, sortProducts, countActiveFilters } from '../../utils/productFilters'
import useFilters from '../../hooks/useFilters'

import ProductGrid from '../../components/catalog/ProductGrid'
import FilterDrawer from '../../components/catalog/FilterDrawer'
import SortDropdown from '../../components/catalog/SortDropdown'
import Pagination from '../../components/catalog/Pagination'

const SIMULATED_LOAD_MS = 350

function Products() {
  const { products, categories, newArrivalIds, priceBounds, brands } = useProductStore()
  const { filters, sort, page, updateFilter, handleSortChange, handlePageChange, clearFilters } = useFilters()
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [loading, setLoading] = useState(false)

  const activeFilterCount = countActiveFilters(filters)

  const { filtered, totalPages, paginated } = useMemo(() => {
    let list = filterProducts(products, filters)
    list = sortProducts(list, sort, newArrivalIds)
    const totalPages = Math.max(1, Math.ceil(list.length / PRODUCTS_PER_PAGE))
    const start = (page - 1) * PRODUCTS_PER_PAGE
    return { filtered: list, totalPages, paginated: list.slice(start, start + PRODUCTS_PER_PAGE) }
  }, [products, filters, sort, page, newArrivalIds])

  useEffect(() => {
    setLoading(true)
    const timer = setTimeout(() => setLoading(false), SIMULATED_LOAD_MS)
    return () => clearTimeout(timer)
  }, [filters, sort, page])

  return (
    <section className="min-h-screen bg-gradient-to-b from-neutral-50 via-white to-neutral-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12 py-8"
        >
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="flex size-12 items-center justify-center rounded-xl bg-brand-100">
                <Package className="size-6 text-brand-600" aria-hidden="true" />
              </div>
              <div>
                <h1 className="text-4xl sm:text-5xl font-bold text-neutral-900">
                  Explore Our Products
                </h1>
                <p className="mt-2 text-neutral-600 text-lg">
                  {filtered.length} product{filtered.length === 1 ? '' : 's'} available
                </p>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="flex gap-3 flex-wrap mt-6">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-100 to-blue-100 px-4 py-2"
              >
                <Sparkles className="size-4 text-brand-600" />
                <span className="text-sm font-semibold text-brand-700">{products.length} Total Items</span>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-100 to-teal-100 px-4 py-2"
              >
                <Zap className="size-4 text-emerald-600" />
                <span className="text-sm font-semibold text-emerald-700">Fast Shipping</span>
              </motion.div>
            </div>
          </div>
        </motion.div>

        <div>
          <div className="min-w-0">
            {/* Filters remain hidden until the customer opens them. */}
            <div className="mb-6 flex items-center justify-between gap-3 rounded-xl border border-neutral-200 bg-white px-4 py-3 shadow-sm">
              <FilterDrawer
                open={drawerOpen}
                onOpenChange={setDrawerOpen}
                resultCount={filtered.length}
                activeCount={activeFilterCount}
                products={products}
                categories={categories}
                brands={brands}
                priceBounds={priceBounds}
                filters={filters}
                onChange={updateFilter}
                onClear={clearFilters}
              />
              <SortDropdown value={sort} onChange={handleSortChange} />
            </div>

            <ProductGrid products={paginated} loading={loading} onClearFilters={clearFilters} />

            {totalPages > 1 && !loading && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mt-12"
              >
                <Pagination page={page} totalPages={totalPages} onPageChange={handlePageChange} />
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Products
