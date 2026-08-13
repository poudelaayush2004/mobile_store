import { motion } from 'framer-motion'

function ProductSpecifications({ specs = [] }) {
  return (
    <div className="divide-y divide-slate-100">
      {specs.map((spec, i) => (
        <motion.div
          key={spec.label}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.25, delay: i * 0.04 }}
          className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-2 sm:gap-4"
        >
          <dt className="text-xs font-bold uppercase tracking-wider text-slate-400 sm:col-start-1">
            {spec.label}
          </dt>
          <dd className="text-sm text-navy-950">{spec.value}</dd>
        </motion.div>
      ))}
    </div>
  )
}

export default ProductSpecifications