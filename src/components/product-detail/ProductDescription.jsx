import { motion } from 'framer-motion'

function ProductDescription({ paragraphs = [] }) {
  return (
    <div className="space-y-4">
      {paragraphs.map((text, i) => (
        <motion.p
          key={i}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.3, delay: i * 0.08 }}
          className="text-base leading-relaxed text-slate-600"
        >
          {text}
        </motion.p>
      ))}
    </div>
  )
}

export default ProductDescription
