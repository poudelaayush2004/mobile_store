import { Shield, Truck, Lock, HeadphonesIcon } from 'lucide-react'
import { motion } from 'framer-motion'
import SectionHeader from './SectionHeader'

const features = [
  { icon: Shield, title: 'Genuine Products', description: 'Every product is 100% authentic with manufacturer warranty and official documentation.', color: '#064BD4', bg: '#EDF3FC' },
  { icon: Truck, title: 'Fast Delivery', description: 'Free next-day delivery on orders over Rs. 99. Real-time tracking on every order.', color: '#068C53', bg: '#E7F7EF' },
  { icon: Lock, title: 'Secure Payment', description: 'Bank-level encryption on every transaction. Your payment details are always safe.', color: '#FA6325', bg: '#FFF3EE' },
  { icon: HeadphonesIcon, title: 'Customer Support', description: 'Dedicated support team available 7 days a week to help with any questions.', color: '#8642B1', bg: '#F5EEFF' },
]

function WhyChooseUs() {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader title="Why Choose AP Store" subtitle="We're committed to delivering the best shopping experience" />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, i) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.35, delay: i * 0.08 }}
                whileHover={{ y: -4 }}
                className="group relative rounded-2xl border border-neutral-200 bg-white p-8 text-center shadow-card overflow-hidden transition-all hover:shadow-lg hover:border-neutral-300"
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity" style={{ backgroundColor: feature.color }} />
                <motion.div
                  whileHover={{ scale: 1.15, rotate: 5 }}
                  className="mx-auto mb-6 flex size-16 items-center justify-center rounded-2xl transition-all group-hover:shadow-lg"
                  style={{ backgroundColor: feature.bg }}
                >
                  <Icon className="size-7" style={{ color: feature.color }} aria-hidden="true" />
                </motion.div>
                <h3 className="relative text-base font-bold text-neutral-900">{feature.title}</h3>
                <p className="relative mt-3 text-sm leading-relaxed text-neutral-600">{feature.description}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default WhyChooseUs
