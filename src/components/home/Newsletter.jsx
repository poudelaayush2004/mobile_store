import { useState } from 'react'
import { Send } from 'lucide-react'
import { motion } from 'framer-motion'

function Newsletter() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(() => {
    try { return localStorage.getItem('newsletter_subscribed') === 'true' } catch { return false }
  })

  function handleSubmit(e) {
    e.preventDefault()
    if (!email.trim()) return
    setSubmitted(true)
    try { localStorage.setItem('newsletter_subscribed', 'true') } catch { /* ignore */ }
    setEmail('')
  }

  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-3xl px-8 py-14 text-center sm:px-12 sm:py-16 bg-gradient-to-br from-brand-600 via-brand-700 to-blue-700 shadow-xl"
        >
          <div
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                'radial-gradient(circle at 30% 20%, rgba(255,255,255,0.2) 0, transparent 45%), radial-gradient(circle at 70% 80%, rgba(255,255,255,0.1) 0, transparent 50%)',
            }}
          />
          <div className="relative z-10">
            <motion.h2 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-3xl font-bold text-white sm:text-4xl"
            >
              Stay in the Loop
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mx-auto mt-4 max-w-md text-base text-white/90"
            >
              Subscribe to our newsletter for exclusive deals, new arrivals, and tech tips delivered to your inbox.
            </motion.p>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-sm px-6 py-3 text-sm font-semibold text-white border border-white/20"
              >
                ✓ Thanks for subscribing! Check your inbox for a welcome offer.
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="flex-1 rounded-full border border-white/30 bg-white/10 backdrop-blur-sm px-5 py-3 text-sm text-white placeholder:text-white/50 transition-all focus:border-white/60 focus:bg-white/15 focus:outline-none focus:ring-0"
                />
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 text-sm font-bold text-brand-700 transition-all hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-700 bg-white hover:bg-neutral-50"
                >
                  <Send className="size-4" aria-hidden="true" />
                  Subscribe
                </motion.button>
              </form>
            )}

            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="mt-5 text-xs text-white/60"
            >
              No spam. Unsubscribe anytime.
            </motion.p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Newsletter
