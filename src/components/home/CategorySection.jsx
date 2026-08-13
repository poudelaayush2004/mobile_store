import { Link } from 'react-router-dom'
import { BatteryCharging, Smartphone, Headphones, Tablet, Zap } from 'lucide-react'
import { motion } from 'framer-motion'
import categories from '../../data/categories'
import SectionHeader from './SectionHeader'

const iconMap = { BatteryCharging, Smartphone, Headphones, Tablet, Zap }

function CategoryCard({ category, index, duplicate = false }) {
  const Icon = iconMap[category.icon] || Smartphone

  return (
    <motion.div
      aria-hidden={duplicate || undefined}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.35, delay: index * 0.06 }}
    >
      <Link
        to={`/products?category=${category.slug}`}
        tabIndex={duplicate ? -1 : undefined}
        className="group relative flex flex-col items-center gap-4 rounded-2xl border border-neutral-200 bg-white p-6 shadow-card overflow-hidden transition-all hover:border-brand-300 hover:shadow-lg"
      >
        <div className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity" style={{ backgroundColor: category.color }} />
        <motion.div
          whileHover={{ scale: 1.15 }}
          className="relative flex size-16 items-center justify-center rounded-2xl transition-all group-hover:shadow-md"
          style={{ backgroundColor: category.bg }}
        >
          <Icon className="size-7" style={{ color: category.color }} aria-hidden="true" />
        </motion.div>
        <span className="relative text-sm font-semibold text-neutral-900 group-hover:text-brand-700 transition-colors">
          {category.name}
        </span>
      </Link>
    </motion.div>
  )
}

function CategorySection() {
  return (
    <section className="bg-gradient-to-b from-white via-neutral-50 to-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader title="Featured Categories" subtitle="Browse our curated collection of premium tech products" />
        <div className="category-marquee" aria-label="Featured product categories">
          <div className="category-marquee-track">
            <div className="category-marquee-group">
              {categories.map((cat, i) => (
                <CategoryCard key={cat.id} category={cat} index={i} />
              ))}
            </div>
            <div className="category-marquee-group" aria-hidden="true">
              {categories.map((cat, i) => (
                <CategoryCard key={`${cat.id}-duplicate`} category={cat} index={i} duplicate />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CategorySection
