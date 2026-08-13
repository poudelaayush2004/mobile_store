function isLight(hex) {
  const h = hex.replace('#', '')
  const r = parseInt(h.slice(0, 2), 16)
  const g = parseInt(h.slice(2, 4), 16)
  const b = parseInt(h.slice(4, 6), 16)
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.6
}

function ProductOptions({ colors = [], selectedColor, onColorChange, storage = null, selectedStorage, onStorageChange }) {
  return (
    <div className="space-y-4">
      {colors.length > 0 && (
        <div>
          <label className="mb-2 block text-sm font-medium text-navy-950">Color</label>
          <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Color options">
            {colors.map((color) => {
              const selected = selectedColor === color.name
              return (
                <button
                  key={color.name}
                  type="button"
                  onClick={() => onColorChange?.(color.name)}
                  aria-pressed={selected}
                  title={color.name}
                  className={`relative flex size-10 items-center justify-center rounded-full border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 ${
                    selected
                      ? 'border-accent-600 ring-2 ring-accent-500/30'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <span
                    className="size-6 rounded-full transition-transform"
                    style={{ backgroundColor: color.hex }}
                  />
                  {selected && (
                    <svg
                      className={`absolute size-4 ${isLight(color.hex) ? 'text-navy-950' : 'text-white'}`}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  )}
                  <span className="sr-only">{color.name}</span>
                </button>
              )
            })}
          </div>
        </div>
      )}

      {storage && storage.length > 0 && (
        <div>
          <label className="mb-2 block text-sm font-medium text-navy-950">Storage</label>
          <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Storage options">
            {storage.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => onStorageChange?.(option)}
                aria-pressed={selectedStorage === option}
                className={`rounded-xl border px-4 py-2 text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 ${
                  selectedStorage === option
                    ? 'border-navy-950 bg-navy-950 text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default ProductOptions