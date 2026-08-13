import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'
import boseQuietComfortImage from '../../assets/headsphones/quietcomfort.jfif'

function PromoBanner() {
  return (
    <section className="bg-neutral-50 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-3xl px-8 py-14 sm:px-12 sm:py-16 lg:px-20 bg-gradient-to-br from-brand-600 via-brand-700 to-blue-700 shadow-xl"
        >
          {/* Decorative gradient orbs */}
          <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-white/10 blur-3xl" aria-hidden="true" />
          <div className="pointer-events-none absolute -left-20 -bottom-20 h-64 w-64 rounded-full bg-white/5 blur-3xl" aria-hidden="true" />

          <div className="relative flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-lg">
              <motion.span 
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="mb-4 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold text-white"
                style={{ background: 'rgba(251, 185, 30, 0.25)' }}
              >
                ⚡ Limited Time Offer
              </motion.span>
              <motion.h2 
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-4xl font-bold text-white sm:text-5xl leading-tight"
              >
                Upgrade Your Tech
              </motion.h2>
              <motion.p 
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="mt-4 text-lg text-white/90 leading-relaxed"
              >
                Get up to 40% off on premium headphones and earphones. Elevate your audio experience today.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <Link
                  to="/products?category=headphones"
                  className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-bold text-brand-700 transition-all hover:bg-neutral-50 hover:shadow-lg focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-700"
                >
                  Shop the Sale
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </motion.div>
            </div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.8, x: 40 }}
              whileInView={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="flex shrink-0 items-center justify-center lg:justify-end"
              aria-hidden="true"
            >
              <div className="relative">
                <div className="flex size-40 items-center justify-center rounded-3xl border border-white/20 bg-white/10 backdrop-blur-md shadow-2xl sm:size-48 overflow-hidden">
                  <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 3, repeat: Infinity }}>
                    <img 
                      src={boseQuietComfortImage}
                      alt="Premium headphones"
                      className="size-36 object-contain drop-shadow-xl sm:size-40"
                    />
                  </motion.div>
                </div>
                <motion.div 
                  initial={{ opacity: 0, scale: 0.5, rotate: -20 }}
                  whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                  transition={{ delay: 0.4 }}
                  className="absolute -right-6 -top-6 rounded-2xl px-5 py-3 shadow-lg bg-gradient-to-br from-promo-gold to-orange-500"
                >
                  <p className="text-xs font-semibold text-white/90">Up to</p>
                  <p className="text-3xl font-extrabold text-white leading-none">40%</p>
                  <p className="text-xs font-semibold text-white/90">Off</p>
                </motion.div>
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="absolute -bottom-4 -left-4 rounded-xl border border-white/20 bg-white/10 backdrop-blur-sm px-4 py-2.5 shadow-lg"
                >
                  <p className="text-xs font-bold text-white">🎧 Premium Audio</p>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default PromoBanner
