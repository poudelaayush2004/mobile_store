import { AnimatePresence, motion } from 'framer-motion'

function ProductGallery({ images = [], selectedIndex = 0, onSelect }) {
  if (!images.length) {
    return (
      <div className="aspect-square w-full rounded-2xl border border-slate-100 bg-slate-50" aria-hidden="true" />
    )
  }

  return (
    <div>
      {/* Main image */}
      <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-slate-100 bg-slate-50">
        <AnimatePresence mode="wait">
          <motion.img
            key={selectedIndex}
            src={images[selectedIndex]}
            alt={`Product view ${selectedIndex + 1}`}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 0.25 }}
            className="absolute inset-0 h-full w-full object-cover p-8"
          />
        </AnimatePresence>
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="no-scrollbar mt-4 flex gap-3 overflow-x-auto pb-1">
          {images.map((src, i) => (
            <button
              key={i}
              type="button"
              onClick={() => onSelect?.(i)}
              aria-label={`View image ${i + 1}`}
              aria-current={i === selectedIndex}
              className={`relative size-20 shrink-0 overflow-hidden rounded-xl border bg-slate-50 transition-all ${
                i === selectedIndex
                  ? 'border-accent-600 ring-2 ring-accent-500/30'
                  : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              <img src={src} alt="" className="h-full w-full object-cover p-2" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default ProductGallery
