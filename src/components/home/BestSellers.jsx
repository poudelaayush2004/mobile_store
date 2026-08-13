import { Link } from 'react-router-dom'
import { ArrowRight, TrendingUp } from 'lucide-react'
import { motion } from 'framer-motion'
import products, { bestSellerIds } from '../../data/products'
import ProductCard from './ProductCard'

function BestSellers() {
  const items = products.filter((p) => bestSellerIds.includes(p.id))

  return (
    <section className="bg-gradient-to-b from-neutral-50 via-white to-neutral-50 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.45 }}
          className="mb-12 flex flex-col items-center gap-3 text-center sm:flex-row sm:justify-between sm:text-left"
        >
          <div>
            <div className="flex items-center gap-2">
              <motion.div
                whileHover={{ scale: 1.1, rotate: 10 }}
                className="flex size-10 items-center justify-center rounded-lg bg-gradient-to-br from-orange-500 to-red-500"
              >
                <TrendingUp className="size-5 text-white" aria-hidden="true" />
              </motion.div>
              <h2 className="text-3xl font-bold text-neutral-900 sm:text-4xl">Best Sellers</h2>
            </div>
            <p className="mt-2 text-neutral-600">Most loved products by our customers</p>
          </div>
          <motion.div whileHover={{ x: 4 }}>
            <Link
              to="/products?sort=best-selling"
              className="inline-flex items-center gap-2 text-sm font-bold text-brand-600 transition-all hover:text-brand-700"
            >
              View All
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </motion.div>
        </motion.div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-6">
          {items.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default BestSellers
