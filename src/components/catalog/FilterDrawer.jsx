import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X, SlidersHorizontal } from 'lucide-react'
import FilterPanel from './FilterPanel'
import useFocusTrap from '../../hooks/useFocusTrap'

function FilterDrawer({ open, onOpenChange, resultCount = 0, activeCount = 0, ...panelProps }) {
  const drawerRef = useRef(null)
  useFocusTrap(drawerRef, open)

  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = prev }
  }, [open])

  useEffect(() => {
    if (!open) return
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onOpenChange(false)
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [open, onOpenChange])

  return (
    <>
      {/* Trigger — shown by the page, hidden at lg */}
      <button
        type="button"
        onClick={() => onOpenChange(true)}
        className="relative inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-navy-950 transition-colors hover:border-slate-300"
      >
        <SlidersHorizontal className="size-4" aria-hidden="true" />
        Filters
        {activeCount > 0 && (
          <span className="flex size-5 items-center justify-center rounded-full bg-accent-600 text-[10px] font-bold text-white">
            {activeCount}
          </span>
        )}
      </button>

      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop */}
            <motion.div
              key="filter-drawer-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => onOpenChange(false)}
              className="fixed inset-0 z-40 bg-navy-950/50 backdrop-blur-sm"
              aria-hidden="true"
            />

            {/* Panel */}
            <motion.div
              key="filter-drawer-panel"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.28 }}
              className="fixed inset-y-0 left-0 z-50 flex w-[320px] max-w-[85vw] flex-col bg-white shadow-2xl"
              ref={drawerRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="filter-drawer-title"
            >
              <header className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                <div className="flex items-center gap-2">
                  <SlidersHorizontal className="size-4 text-slate-400" aria-hidden="true" />
                  <h2 id="filter-drawer-title" className="text-base font-bold text-navy-950">Filters</h2>
                  {activeCount > 0 && (
                    <span className="flex size-5 items-center justify-center rounded-full bg-accent-600 text-[10px] font-bold text-white">
                      {activeCount}
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => onOpenChange(false)}
                  className="flex size-9 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-navy-950"
                  aria-label="Close filters"
                >
                  <X className="size-5" aria-hidden="true" />
                </button>
              </header>

              <div className="flex-1 overflow-y-auto px-5 py-4">
                <FilterPanel {...panelProps} />
              </div>

              <footer className="border-t border-slate-100 px-5 py-4">
                <button
                  type="button"
                  onClick={() => onOpenChange(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-accent-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-500"
                >
                  Show {resultCount} Product{resultCount === 1 ? '' : 's'}
                </button>
              </footer>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

export default FilterDrawer
