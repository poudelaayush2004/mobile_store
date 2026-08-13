import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search } from 'lucide-react'
import { motion } from 'framer-motion'

import {
  filterProducts,
  sortProducts,
  searchProducts,
  buildCategoryNameMap,
  countActiveFilters,
} from '../../utils/productFilters'
import useProductStore, { PRODUCTS_PER_PAGE } from '../../store/productStore'
import useFilters from '../../hooks/useFilters'

import SearchBar from '../../components/common/SearchBar'
import SearchEmptyState from '../../components/search/SearchEmptyState'
import FilterChips from '../../components/search/FilterChips'
import ProductGrid from '../../components/catalog/ProductGrid'
import FilterSidebar from '../../components/catalog/FilterSidebar'
import FilterDrawer from '../../components/catalog/FilterDrawer'
import SortDropdown from '../../components/catalog/SortDropdown'
import Pagination from '../../components/catalog/Pagination'

const SIMULATED_LOAD_MS = 300

function SearchResults() {
  const { products, categories, newArrivalIds, priceBounds, brands } = useProductStore()
  const { filters, sort, page, updateFilter, handleSortChange, handlePageChange, clearFilters } = useFilters()
  const [searchParams] = useSearchParams()
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [loading, setLoading] = useState(false)

  const query = (searchParams.get('q') || '').trim()
  const activeFilterCount = countActiveFilters(filters)

  const categoryNameMap = useMemo(() => buildCategoryNameMap(categories), [categories])

  const { filtered, totalPages, paginated } = useMemo(() => {
    let list = searchProducts(products, query, categoryNameMap)
    list = filterProducts(list, filters)
    list = sortProducts(list, sort, newArrivalIds)

    const totalPages = Math.max(1, Math.ceil(list.length / PRODUCTS_PER_PAGE))
    const start = (page - 1) * PRODUCTS_PER_PAGE
    return {
      filtered: list,
      totalPages,
      paginated: list.slice(start, start + PRODUCTS_PER_PAGE),
    }
  }, [products, query, filters, sort, page, categoryNameMap, newArrivalIds])

  useEffect(() => {
    setLoading(true)
    const timer = setTimeout(() => setLoading(false), SIMULATED_LOAD_MS)
    return () => clearTimeout(timer)
  }, [query, filters, sort, page])

  const popularSearches = useMemo(() => ['iPhone', 'AirPods', 'Galaxy', 'iPad', 'Charger'], [])

  const hasQuery = Boolean(query)
  const showPrompt = !hasQuery && activeFilterCount === 0
  const showNoResults = hasQuery && filtered.length === 0
  const showFilters = !showPrompt

  return (
    <section className="bg-slate-50 py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Search bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-8 flex justify-center"
        >
          <SearchBar key={query} defaultValue={query} className="w-full max-w-2xl" />
        </motion.div>

        {/* Empty prompt — no query yet */}
        {showPrompt ? (
          <SearchEmptyState />
        ) : (
          <>
            {/* Results header */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05 }}
              className="mb-6"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <Search className="size-6 text-accent-500" aria-hidden="true" />
                    <h1 className="text-2xl font-bold text-navy-950 sm:text-3xl">
                      {hasQuery ? (
                        <>
                          Results for &ldquo;{query}&rdquo;
                        </>
                      ) : (
                        'Products'
                      )}
                    </h1>
                  </div>
                  <p className="mt-1 text-slate-500">
                    {filtered.length} product{filtered.length === 1 ? '' : 's'} found
                  </p>
                </div>

                <div className="hidden sm:block">
                  <SortDropdown value={sort} onChange={handleSortChange} />
                </div>
              </div>

              {/* Active filter chips */}
              {activeFilterCount > 0 && (
                <div className="mt-4">
                  <FilterChips
                    query={hasQuery ? query : ''}
                    filters={filters}
                    categories={categories}
                    onRemoveQuery={clearFilters}
                    onRemoveFilter={updateFilter}
                    onClear={clearFilters}
                  />
                </div>
              )}
            </motion.div>

            {/* No results */}
            {showNoResults ? (
              <SearchEmptyState
                query={query}
                hasFilters={activeFilterCount > 0}
                onClearFilters={clearFilters}
                suggestions={popularSearches}
              />
            ) : (
              <>
                {/* Content grid */}
                <div className="flex gap-6 lg:gap-8">
                  {showFilters && (
                    <FilterSidebar
                      products={products}
                      categories={categories}
                      brands={brands}
                      priceBounds={priceBounds}
                      filters={filters}
                      onChange={updateFilter}
                      onClear={clearFilters}
                      activeCount={activeFilterCount}
                    />
                  )}

                  <div className="flex-1 min-w-0">
                    {/* Mobile filter button + sort */}
                    <div className="mb-6 flex items-center justify-between gap-3 lg:hidden">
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

                    <ProductGrid
                      products={paginated}
                      loading={loading}
                      onClearFilters={clearFilters}
                    />

                    {totalPages > 1 && !loading && (
                      <div className="mt-10">
                        <Pagination
                          page={page}
                          totalPages={totalPages}
                          onPageChange={handlePageChange}
                        />
                      </div>
                    )}
                  </div>
                </div>
              </>
            )}
          </>
        )}
      </div>
    </section>
  )
}

export default SearchResults