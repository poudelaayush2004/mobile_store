import { useState } from 'react'
import { Check, Copy, Sparkles, X } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'

function AnnouncementBar({
  message = 'Free shipping on orders over Rs. 99 — use code',
  code = 'APSTORE',
  className = '',
}) {
  const [dismissed, setDismissed] = useState(false)
  const [copied, setCopied] = useState(false)

  function handleCopy() {
    navigator.clipboard.writeText(code).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  return (
    <AnimatePresence>
      {!dismissed && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.25 }}
          className={`overflow-hidden bg-brand-950 text-white ${className}`}
        >
          <div className="relative mx-auto flex max-w-7xl items-center justify-center gap-2 px-6 py-2.5 text-center text-xs font-medium sm:text-sm">
            <Sparkles className="size-4 shrink-0 text-promo-gold" aria-hidden="true" />
            <span>{message}</span>
            <button
              onClick={handleCopy}
              className="inline-flex items-center gap-1 rounded-md border border-white/20 bg-white/10 px-2 py-0.5 font-bold tracking-wide text-white transition-colors hover:bg-white/20"
              aria-label={`Copy promo code ${code}`}
            >
              {code}
              {copied
                ? <Check className="size-3 text-success" aria-hidden="true" />
                : <Copy className="size-3 text-white/60" aria-hidden="true" />
              }
            </button>
            <button
              onClick={() => setDismissed(true)}
              className="absolute right-4 inline-flex rounded-full p-1 text-white/60 transition-colors hover:text-white"
              aria-label="Dismiss announcement"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default AnnouncementBar
