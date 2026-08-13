import { motion } from 'framer-motion'
import ProductGrid from '../catalog/ProductGrid'

function RelatedProducts({ products = [], excludeId, category }) {
  const related = products
    .filter((p) => p.category === category && p.id !== excludeId)
    .slice(0, 4)

  if (!related.length) return null

  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.4 }}
      className="mt-14 lg:mt-20"
      aria-label="Related products"
    >
      <div className="mb-6">
        <h2 className="text-xl font-bold text-navy-950 sm:text-2xl">You May Also Like</h2>
        <p className="mt-1 text-sm text-slate-500">
          Customers looking at this item also viewed these products.
        </p>
      </div>
      <ProductGrid products={related} />
    </motion.section>
  )
}

export default RelatedProducts