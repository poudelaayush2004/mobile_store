import { Package, Tag, Hash } from 'lucide-react'

const TYPE_META = {
  product: { icon: Package, label: 'Product' },
  category: { icon: Tag, label: 'Category' },
  brand: { icon: Hash, label: 'Brand' },
}

function SearchSuggestions({ suggestions = [], activeIndex = -1, onSelect }) {
  if (!suggestions.length) return null

  return (
    <ul
      className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-2xl border border-slate-100 bg-white py-2 shadow-xl shadow-navy-950/10"
      role="listbox"
      aria-label="Search suggestions"
    >
      {suggestions.map((suggestion, index) => {
        const meta = TYPE_META[suggestion.type] || TYPE_META.product
        const Icon = meta.icon
        const isActive = index === activeIndex
        return (
          <li key={`${suggestion.type}:${suggestion.value}`}>
            <button
              type="button"
              role="option"
              aria-selected={isActive}
              onMouseDown={(event) => {
                event.preventDefault()
                onSelect(suggestion)
              }}
              className={`flex w-full items-center gap-3 px-4 py-2.5 text-left transition-colors focus-visible:outline-none focus-visible:bg-accent-50/60 ${
                isActive ? 'bg-accent-50/60' : 'hover:bg-slate-50'
              }`}
            >
              <span
                className={`flex size-8 shrink-0 items-center justify-center rounded-lg ${
                  suggestion.type === 'product'
                    ? 'bg-slate-100 text-slate-500'
                    : suggestion.type === 'category'
                      ? 'bg-accent-100/70 text-accent-600'
                      : 'bg-indigo-100/70 text-indigo-600'
                }`}
              >
                <Icon className="size-4" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-medium text-navy-950">
                  {suggestion.label}
                </span>
                {suggestion.sublabel && (
                  <span className="block truncate text-xs text-slate-400">
                    {suggestion.sublabel}
                  </span>
                )}
              </span>
              <span className="shrink-0 text-[10px] font-bold uppercase tracking-wider text-slate-300">
                {meta.label}
              </span>
            </button>
          </li>
        )
      })}
    </ul>
  )
}

export default SearchSuggestions
