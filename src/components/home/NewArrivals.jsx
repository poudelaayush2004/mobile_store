import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'
import products, { newArrivalIds } from '../../data/products'
import ProductCard from './ProductCard'

function NewArrivals() {
  const items = products.filter((p) => newArrivalIds.includes(p.id))

  return (
    <section className="py-16 sm:py-20">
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
                whileHover={{ scale: 1.1, rotate: -10 }}
                className="flex size-10 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500"
              >
                <span className="text-lg">✨</span>
              </motion.div>
              <h2 className="text-3xl font-bold text-neutral-900 sm:text-4xl">New Arrivals</h2>
            </div>
            <p className="mt-2 text-neutral-600">Fresh additions to our collection — be the first to get your hands on them</p>
          </div>
          <motion.div whileHover={{ x: 4 }}>
            <Link
              to="/products?sort=newest"
              className="inline-flex items-center gap-2 text-sm font-bold text-brand-600 transition-all hover:text-brand-700"
            >
              View All
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </motion.div>
        </motion.div>

        <div className="no-scrollbar -mx-6 flex gap-4 overflow-x-auto px-6 pb-4 snap-x snap-mandatory">
          {items.map((product, index) => (
            <motion.div 
              key={product.id} 
              className="w-[260px] min-w-[260px] snap-start sm:w-[280px] sm:min-w-[280px]"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <ProductCard product={product} index={index} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default NewArrivals
