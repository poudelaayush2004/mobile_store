import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import products, { featuredProductIds } from '../../data/products'
import ProductCard from './ProductCard'
import SectionHeader from './SectionHeader'

const tabs = [
  { key: 'all', label: 'All' },
  { key: 'smartphones', label: 'Smartphones' },
  { key: 'earphones', label: 'Earphones' },
  { key: 'airpods', label: 'AirPods' },
  { key: 'tablets', label: 'Tablets' },
  { key: 'headphones', label: 'Headphones' },
  { key: 'chargers', label: 'Chargers' },
]

function FeaturedProducts() {
  const [active, setActive] = useState('all')

  const featured = products.filter((p) => featuredProductIds.includes(p.id))
  const filtered = active === 'all' ? featured : featured.filter((p) => p.category === active)

  const tabsWithCount = tabs
    .map((tab) => ({
      ...tab,
      count: tab.key === 'all' ? featured.length : featured.filter((p) => p.category === tab.key).length,
    }))
    .filter((tab) => tab.count > 0)

  return (
    <section className="py-16 sm:py-20 bg-gradient-to-b from-neutral-50 via-white to-neutral-50">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader title="Featured Products" subtitle="Hand-picked selection of our most popular devices" />

        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {tabsWithCount.map((tab) => (
            <motion.button
              key={tab.key}
              onClick={() => setActive(tab.key)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-brand-600 ${
                active === tab.key
                  ? 'bg-gradient-to-r from-brand-600 to-blue-600 text-white shadow-md'
                  : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200 hover:text-neutral-900'
              }`}
            >
              {tab.label}
              <span className={`text-xs font-medium ${active === tab.key ? 'text-white/70' : 'text-neutral-400'}`}>
                {tab.count}
              </span>
            </motion.button>
          ))}
        </div>

        <motion.div
          key={active}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.25 }}
          className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4"
        >
          {filtered.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </motion.div>

        {filtered.length === 0 && (
          <p className="py-12 text-center text-neutral-400">No featured products in this category.</p>
        )}

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-12 text-center"
        >
          <Link
            to="/products"
            className="inline-flex items-center gap-2 rounded-full border-2 border-brand-600 px-8 py-3 text-sm font-bold text-brand-600 transition-all hover:bg-brand-600 hover:text-white focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2"
          >
            View All Products
            <motion.span initial={{ x: 0 }} whileHover={{ x: 4 }} className="inline-block">
              →
            </motion.span>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

export default FeaturedProducts
