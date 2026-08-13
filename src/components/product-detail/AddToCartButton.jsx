import { motion } from 'framer-motion'
import { ShoppingCart, Loader } from 'lucide-react'

function AddToCartButton({ disabled = false, onClick, loading = false }) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      disabled={disabled || loading}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.15 }}
      className="flex w-full items-center justify-center gap-2 rounded-xl bg-navy-950 px-6 py-3.5 text-base font-medium text-white transition-colors hover:bg-accent-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-40"
    >
      {loading ? (
        <Loader className="size-5 animate-spin" aria-hidden="true" />
      ) : (
        <ShoppingCart className="size-5" aria-hidden="true" />
      )}
      <span>{loading ? 'Adding...' : 'Add to Cart'}</span>
    </motion.button>
  )
}

export default AddToCartButton
