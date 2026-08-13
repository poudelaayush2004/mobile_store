import { Link } from 'react-router-dom'
import { ArrowRight, ShieldCheck, ShoppingBag, Star, Truck } from 'lucide-react'
import { motion } from 'framer-motion'
import heroImage from '../../assets/hero/hero.png'

function HeroSection() {
  return (
    <section
      className="relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #021234, #064BD4)' }}
    >
      {/* Hero background image */}
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center right',
        }}
        aria-hidden="true"
      />

      {/* Grid pattern */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
        aria-hidden="true"
      />

      {/* Glow orbs */}
      <div className="pointer-events-none absolute -left-32 top-1/2 h-[500px] w-[500px] -translate-y-1/2 rounded-full blur-3xl" style={{ background: 'rgba(8,100,229,0.15)' }} aria-hidden="true" />
      <div className="pointer-events-none absolute -right-32 top-1/3 h-[400px] w-[400px] rounded-full blur-3xl" style={{ background: 'rgba(66,134,229,0.12)' }} aria-hidden="true" />

      <div className="relative mx-auto flex min-h-[520px] max-w-7xl items-center px-6 py-16 lg:min-h-[600px] lg:py-0">
        {/* Left copy */}
        <div className="flex-1 lg:max-w-xl">
          <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
            <span className="mb-4 inline-block rounded-full border border-brand-400/30 bg-brand-600/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-brand-200">
              New Season Collection
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl"
          >
            Find Your{' '}
            <span style={{ background: 'linear-gradient(135deg, #88B7F4, #00A9D9)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Perfect
            </span>
            <br />
            Device
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="mt-5 max-w-md text-base leading-relaxed text-brand-200/80 sm:text-lg"
          >
            Premium smartphones, tablets, and accessories — all at competitive prices with fast delivery and genuine product guarantee.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <Link
              to="/products?category=smartphones"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand-950 transition-colors hover:bg-neutral-50"
            >
              <ShoppingBag className="size-4" aria-hidden="true" />
              Shop Smartphones
            </Link>
            <Link
              to="/products?category=accessories"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-white/40 hover:bg-white/10"
            >
              Explore Accessories
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.32 }}
            className="mt-6 flex flex-wrap items-center gap-4 text-xs text-brand-200/60"
          >
            <span className="flex items-center gap-1.5">
              <Star className="size-3.5 fill-promo-gold text-promo-gold" aria-hidden="true" />
              10k+ happy customers
            </span>
            <span className="h-3 w-px bg-white/20" aria-hidden="true" />
            <span className="flex items-center gap-1.5">
              <Truck className="size-3.5 text-brand-400" aria-hidden="true" />
              Free shipping over Rs. 99
            </span>
            <span className="h-3 w-px bg-white/20" aria-hidden="true" />
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="size-3.5 text-brand-400" aria-hidden="true" />
              Genuine products
            </span>
          </motion.div>
        </div>

        {/* Right visual — hero image showcase */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, x: 40 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
          className="pointer-events-none hidden flex-1 justify-center lg:flex"
          aria-hidden="true"
        >
          <div className="relative flex items-center justify-center">
            <div className="absolute h-96 w-96 rounded-full blur-3xl" style={{ background: 'rgba(8,100,229,0.2)' }} />

            {/* Hero main image */}
            <motion.div 
              className="relative z-10"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            >
              <img 
                src={heroImage}
                alt="Featured hero products"
                className="h-[480px] w-auto object-contain drop-shadow-2xl"
              />
            </motion.div>

            {/* Bottom delivery badge */}
            <div className="absolute -bottom-4 -left-8 z-20 flex items-center gap-2 rounded-2xl border border-white/10 bg-white/10 px-4 py-2.5 shadow-xl backdrop-blur-md">
              <Truck className="size-4 text-brand-400" />
              <div>
                <p className="text-[10px] text-white/50">Delivery</p>
                <p className="text-xs font-bold text-white">Next Day Free</p>
              </div>
            </div>

            {/* Top customer badge */}
            <div className="absolute -right-6 top-8 z-20 rounded-2xl border border-white/10 bg-white/10 px-4 py-2.5 shadow-xl backdrop-blur-md">
              <p className="text-[10px] text-white/50">Customers</p>
              <p className="text-sm font-extrabold text-white">10k+ ⭐</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default HeroSection
