import { motion } from 'framer-motion'
import {
  Target,
  Shield,
  Zap,
  Heart,
  Globe,
  Users,
  Award,
  TrendingUp,
  Package,
  Sparkles,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react'

const values = [
  {
    icon: Target,
    title: 'Customer Obsession',
    description: 'Every decision we make starts with you. We listen, learn, and iterate to deliver the best possible shopping experience.',
    color: 'from-blue-500 to-blue-600',
  },
  {
    icon: Shield,
    title: 'Quality First',
    description: 'We partner only with trusted brands and rigorously vet every product. If we wouldn\'t buy it, we won\'t sell it.',
    color: 'from-green-500 to-emerald-600',
  },
  {
    icon: Zap,
    title: 'Speed & Reliability',
    description: 'Fast shipping, real-time tracking, and hassle-free returns. We respect your time as much as you do.',
    color: 'from-yellow-500 to-orange-600',
  },
  {
    icon: Heart,
    title: 'Integrity Always',
    description: 'Transparent pricing and fair policies. No hidden fees or dark patterns — just straight talk.',
    color: 'from-red-500 to-pink-600',
  },
  {
    icon: Globe,
    title: 'Sustainability',
    description: 'Eco-friendly packaging, carbon-neutral shipping options, and a commitment to reducing e-waste through trade-in programs.',
    color: 'from-teal-500 to-cyan-600',
  },
  {
    icon: Sparkles,
    title: 'Innovation',
    description: 'We\'re constantly exploring new ways to make tech shopping smarter — from AI-powered recommendations to AR previews.',
    color: 'from-purple-500 to-indigo-600',
  },
]

const stats = [
  { value: '250K+', label: 'Happy Customers', icon: Users },
  { value: '5,000+', label: 'Products Curated', icon: Package },
  { value: '4.9/5', label: 'Average Rating', icon: Award },
  { value: '98%', label: 'On-Time Delivery', icon: TrendingUp },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

function About() {
  return (
    <div className="bg-gradient-to-b from-neutral-50 via-white to-neutral-50">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-600/20 via-transparent to-brand-700/20" />
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 80%, rgba(59,130,246,0.15) 0, transparent 40%), radial-gradient(circle at 80% 20%, rgba(139,92,246,0.15) 0, transparent 40%)',
          }}
        />
        <div className="relative mx-auto max-w-7xl px-6 py-20 sm:py-28 lg:py-32">
          <div className="max-w-4xl">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 rounded-full bg-brand-100 px-4 py-1.5 text-xs font-semibold text-brand-700 mb-6"
            >
              <Sparkles className="size-3.5" aria-hidden="true" />
              Our Story
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-neutral-900 leading-tight"
            >
              Technology that works{' '}
              <span className="bg-gradient-to-r from-brand-600 to-blue-600 bg-clip-text text-transparent">
                for you
              </span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-6 text-xl text-neutral-600 max-w-3xl leading-relaxed"
            >
              AP Store was born from a simple frustration: buying electronics online shouldn't feel like a gamble. We curate every product, stand behind every order, and treat every customer like our only customer.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="mx-auto max-w-7xl px-6 py-16 sm:py-20">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              variants={itemVariants}
              className="group relative rounded-2xl border border-neutral-200 bg-white p-8 text-center transition-all hover:shadow-lg hover:border-brand-300"
            >
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-brand-50 to-blue-50 opacity-0 transition-opacity group-hover:opacity-100" />
              <div className="relative z-10">
                <motion.div 
                  whileHover={{ scale: 1.1 }}
                  className="flex size-14 items-center justify-center mx-auto rounded-xl bg-brand-100 text-brand-600 group-hover:shadow-md transition-all"
                >
                  <stat.icon className="size-7" aria-hidden="true" />
                </motion.div>
                <div className="mt-5 text-4xl sm:text-5xl font-bold text-neutral-900">{stat.value}</div>
                <p className="mt-2 text-sm font-medium text-neutral-600">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Our Values */}
      <section className="mx-auto max-w-7xl px-6 py-16 sm:py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900">Our Core Values</h2>
          <p className="mt-3 text-lg text-neutral-600">The principles that guide every decision we make</p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {values.map((v) => (
            <motion.div
              key={v.title}
              variants={itemVariants}
              whileHover={{ y: -4 }}
              className="group relative rounded-2xl border border-neutral-200 bg-white overflow-hidden transition-all hover:shadow-lg hover:border-brand-300"
            >
              <div className={`absolute -top-12 -right-12 w-32 h-32 rounded-full opacity-0 group-hover:opacity-10 bg-gradient-to-br ${v.color} transition-opacity`} />
              
              <div className="relative z-10 p-6">
                <motion.div 
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className={`flex size-12 items-center justify-center rounded-xl bg-gradient-to-br ${v.color} text-white shadow-md group-hover:shadow-lg transition-all`}
                >
                  <v.icon className="size-6" aria-hidden="true" />
                </motion.div>

                <h3 className="mt-4 text-lg font-bold text-neutral-900">{v.title}</h3>
                <p className="mt-2 text-sm text-neutral-600 leading-relaxed">{v.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Mission Section */}
      <section className="mx-auto max-w-7xl px-6 py-16 sm:py-20">
        <div className="rounded-2xl border border-neutral-200 bg-white p-10 sm:p-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900">Our Mission</h2>
            <p className="mt-3 text-lg text-neutral-600">We're building the most trusted destination for personal technology</p>

            <div className="mt-8 space-y-4 max-w-3xl mx-auto">
              <p className="text-base text-neutral-700 leading-relaxed">
                The world of consumer electronics moves fast. New models, new specs, new promises — every quarter. But what matters doesn't change: you want a device that works, at a fair price, backed by people who care.
              </p>
              <p className="text-base text-neutral-700 leading-relaxed">
                That's why we hand-select every product in our catalog. Why we offer a 30-day no-questions return policy. Why we invest in real human support, not chatbots. And why we're transparent about pricing, specs, and availability — always.
              </p>
            </div>

            {/* Badges */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row flex-wrap"
            >
              <motion.span variants={itemVariants} className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-600 to-blue-600 px-4 py-2.5 text-sm font-bold text-white shadow-md">
                <CheckCircle2 className="size-4" aria-hidden="true" />
                Shop with confidence
              </motion.span>
              <motion.span variants={itemVariants} className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-600 to-teal-600 px-4 py-2.5 text-sm font-bold text-white shadow-md">
                <Shield className="size-4" aria-hidden="true" />
                30-day returns
              </motion.span>
              <motion.span variants={itemVariants} className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-orange-600 to-red-600 px-4 py-2.5 text-sm font-bold text-white shadow-md">
                <Zap className="size-4" aria-hidden="true" />
                Fast shipping
              </motion.span>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="mx-auto max-w-7xl px-6 py-16 sm:py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-brand-600 via-brand-700 to-blue-700 p-10 sm:p-16 text-center shadow-xl"
        >
          <div
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                'radial-gradient(circle at 30% 20%, rgba(255,255,255,0.2) 0, transparent 45%), radial-gradient(circle at 70% 80%, rgba(255,255,255,0.1) 0, transparent 50%)',
            }}
          />
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="relative z-10"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
              Ready to experience the difference?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-white/90">
              Join over 250,000 customers who trust AP Store for their tech needs. Start shopping today and discover why we're different.
            </p>
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row"
            >
              <motion.a
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="/products"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-white px-8 text-sm font-bold text-brand-600 transition-all hover:shadow-lg focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
              >
                Browse Products
                <ArrowRight className="size-4" />
              </motion.a>
              <motion.a
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="/contact"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border-2 border-white/30 px-8 text-sm font-bold text-white transition-all hover:bg-white/10 hover:border-white/60 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
              >
                Get in Touch
                <ArrowRight className="size-4" />
              </motion.a>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>
    </div>
  )
}

export default About
