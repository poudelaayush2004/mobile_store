import { Link } from 'react-router-dom'
import { ShoppingCart, PackageSearch } from 'lucide-react'
import { motion } from 'framer-motion'

function EmptyCart() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-slate-50 px-6 py-20 text-center"
    >
      <div className="flex size-16 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-400">
        <ShoppingCart className="size-8" aria-hidden="true" />
      </div>
      <h3 className="mt-6 text-xl font-semibold text-navy-950">Your cart is empty</h3>
      <p className="mt-2 max-w-sm text-slate-500">
        Looks like you haven&apos;t added any products yet.
      </p>
      <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
        <Link
          to="/products"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-navy-950 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2"
        >
          <PackageSearch className="size-4" aria-hidden="true" />
          Continue Shopping
        </Link>
      </div>
    </motion.div>
  )
}

export default EmptyCart