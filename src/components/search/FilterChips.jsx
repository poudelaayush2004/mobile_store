import { X } from 'lucide-react'
import { formatMoney } from '../../utils/orderStatus'

function Chip({ label, onRemove }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white py-1.5 pl-3 pr-1.5 text-xs font-medium text-navy-950 shadow-sm transition-colors hover:border-slate-300">
      {label}
      <button
        type="button"
        onClick={onRemove}
        className="flex size-4 shrink-0 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-red-50 hover:text-red-500"
        aria-label={`Remove filter: ${label}`}
      >
        <X className="size-3" aria-hidden="true" />
      </button>
    </span>
  )
}

function FilterChips({
  query = '',
  filters = {},
  categories = [],
  onRemoveQuery,
  onRemoveFilter,
  onClear,
}) {
  const chips = []

  if (query) {
    chips.push({
      key: 'query',
      label: `"${query}"`,
      onRemove: onRemoveQuery,
    })
  }

  if (filters.category) {
    const cat = categories.find((c) => c.id === filters.category)
    chips.push({
      key: 'category',
      label: cat ? cat.name : filters.category,
      onRemove: () => onRemoveFilter('category', ''),
    })
  }

  for (const brand of filters.brands) {
    chips.push({
      key: `brand:${brand}`,
      label: brand,
      onRemove: () =>
        onRemoveFilter(
          'brands',
          filters.brands.filter((b) => b !== brand),
        ),
    })
  }

  if (filters.priceMin != null || filters.priceMax != null) {
    const min = filters.priceMin != null ? formatMoney(filters.priceMin) : formatMoney(0)
    const max = filters.priceMax != null ? formatMoney(filters.priceMax) : 'any'
    chips.push({
      key: 'price',
      label: `${min} — ${max}`,
      onRemove: () => {
        onRemoveFilter('priceMin', null)
        onRemoveFilter('priceMax', null)
      },
    })
  }

  if (filters.availability && filters.availability !== 'all') {
    chips.push({
      key: 'availability',
      label: filters.availability === 'inStock' ? 'In Stock' : 'Out of Stock',
      onRemove: () => onRemoveFilter('availability', 'all'),
    })
  }

  if (filters.minDiscount) {
    chips.push({
      key: 'discount',
      label: `${filters.minDiscount}%+ off`,
      onRemove: () => onRemoveFilter('minDiscount', 0),
    })
  }

  if (!chips.length) return null

  return (
    <div className="flex flex-wrap items-center gap-2">
      {chips.map((chip) => (
        <Chip key={chip.key} label={chip.label} onRemove={chip.onRemove} />
      ))}
      {chips.length > 1 && (
        <button
          type="button"
          onClick={onClear}
          className="ml-1 inline-flex items-center gap-1 rounded-full border border-transparent px-3 py-1.5 text-xs font-medium text-slate-400 transition-colors hover:border-red-100 hover:text-red-500"
        >
          Clear all
        </button>
      )}
    </div>
  )
}

export default FilterChips
