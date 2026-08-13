import { motion } from 'framer-motion'
import { MAX_CART_QUANTITY } from '../../store/cartStore'

function QuantitySelector({ value = 1, onChange, disabled = false, max = MAX_CART_QUANTITY }) {
  const handleChange = (newVal) => {
    const clamped = Math.max(1, Math.min(max, newVal))
    onChange?.(clamped)
  }

  return (
    <div className="flex items-center gap-0 rounded-xl border border-slate-200 bg-white disabled:opacity-50" role="group" aria-label="Quantity selector">
      <button
        type="button"
        onClick={() => handleChange(value - 1)}
        disabled={disabled || value <= 1}
        className="flex size-10 shrink-0 items-center justify-center rounded-l-xl text-slate-600 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 disabled:cursor-not-allowed disabled:opacity-30"
        aria-label="Decrease quantity"
      >
        <motion.span whileTap={{ scale: 0.85 }}>
          <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
        </motion.span>
      </button>

      <input
        type="number"
        min="1"
        max={max}
        value={value}
        onChange={(e) => handleChange(Number(e.target.value) || 1)}
        onBlur={(e) => handleChange(Number(e.target.value) || 1)}
        disabled={disabled}
        className="w-16 h-10 text-center text-navy-950 font-medium border-0 outline-none focus:ring-0"
        aria-label="Quantity"
        inputMode="numeric"
      />

      <button
        type="button"
        onClick={() => handleChange(value + 1)}
        disabled={disabled || value >= max}
        className="flex size-10 shrink-0 items-center justify-center rounded-r-xl text-slate-600 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 disabled:cursor-not-allowed disabled:opacity-30"
        aria-label="Increase quantity"
      >
        <motion.span whileTap={{ scale: 0.85 }}>
          <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
        </motion.span>
      </button>
    </div>
  )
}

export default QuantitySelector