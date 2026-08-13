import { PackageX } from 'lucide-react'
import { motion } from 'framer-motion'
import ProductCard from './ProductCard'
import ProductSkeleton from './ProductSkeleton'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.03 } },
}

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.3 } },
}

function EmptyState({ onClearFilters }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-slate-50 px-6 py-20 text-center">
      <PackageX className="size-12 text-slate-300" aria-hidden="true" />
      <h3 className="mt-4 text-lg font-semibold text-navy-950">No products found</h3>
      <p className="mt-1 max-w-sm text-sm leading-relaxed text-slate-500">
        Try adjusting your filters or search to find what you're looking for.
      </p>
      {onClearFilters && (
        <button
          onClick={onClearFilters}
          className="mt-6 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-medium text-navy-950 transition-colors hover:border-accent-200 hover:bg-accent-50/50 hover:text-accent-700"
        >
          Clear all filters
        </button>
      )}
    </div>
  )
}

function ProductGrid({ products, loading = false, onClearFilters, skeletonCount = 8 }) {
  if (loading) {
    return (
      <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: skeletonCount }).map((_, i) => (
          <ProductSkeleton key={i} />
        ))}
      </div>
    )
  }

  if (!products.length) {
    return <EmptyState onClearFilters={onClearFilters} />
  }

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      key="grid"
      className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4"
    >
      {products.map((product) => (
        <motion.div key={product.id} variants={item}>
          <ProductCard product={product} />
        </motion.div>
      ))}
    </motion.div>
  )
}

export default ProductGrid