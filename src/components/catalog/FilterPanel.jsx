import { useMemo } from 'react'
import { X } from 'lucide-react'
import {
  AVAILABILITY_OPTIONS,
  DISCOUNT_OPTIONS,
} from '../../utils/productFilters'

function Section({ title, children, className = '' }) {
  return (
    <div className={`border-b border-slate-100 py-5 first:pt-0 last:border-0 last:pb-0 ${className}`}>
      <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-400">
        {title}
      </h3>
      {children}
    </div>
  )
}

function Radio({ active, children, count, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex w-full items-center justify-between rounded-lg px-2 py-2 text-sm transition-colors ${
        active
          ? 'bg-accent-600/10 font-medium text-accent-700'
          : 'text-slate-600 hover:bg-slate-50'
      }`}
    >
      <span className="flex items-center gap-2.5">
        <span
          className={`flex size-4 shrink-0 items-center justify-center rounded-full border ${
            active ? 'border-accent-600' : 'border-slate-300'
          }`}
        >
          {active && <span className="size-2 rounded-full bg-accent-600" />}
        </span>
        {children}
      </span>
      {count != null && <span className="text-xs text-slate-400">{count}</span>}
    </button>
  )
}

function Checkbox({ active, children, count, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full items-center justify-between rounded-lg px-2 py-2 text-sm text-slate-600 transition-colors hover:bg-slate-50"
    >
      <span className="flex items-center gap-2.5">
        <span
          className={`flex size-4 shrink-0 items-center justify-center rounded border ${
            active ? 'border-accent-600 bg-accent-600' : 'border-slate-300'
          }`}
        >
          {active && (
            <svg className="size-3 text-white" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path
                d="M2.5 6.5L5 9l4.5-6"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
        </span>
        {children}
      </span>
      {count != null && <span className="text-xs text-slate-400">{count}</span>}
    </button>
  )
}

function FilterPanel({ products, categories, brands, priceBounds, filters, onChange, onClear, activeCount = 0 }) {
  const categoryCounts = useMemo(() => {
    const counts = new Map()
    for (const p of products) counts.set(p.category, (counts.get(p.category) || 0) + 1)
    return counts
  }, [products])

  return (
    <div>
      {/* Categories */}
      <Section title="Category">
        <div className="space-y-0.5">
          <Radio
            active={!filters.category}
            onClick={() => onChange('category', '')}
          >
            All Categories
          </Radio>
          {categories.map((cat) => (
            <Radio
              key={cat.id}
              active={filters.category === cat.id}
              count={categoryCounts.get(cat.id) || 0}
              onClick={() => onChange('category', cat.id)}
            >
              {cat.name}
            </Radio>
          ))}
        </div>
      </Section>

      {/* Brands */}
      <Section title="Brand">
        <div className="space-y-0.5">
          {brands.map((b) => (
            <Checkbox
              key={b.name}
              active={filters.brands.includes(b.name)}
              count={b.count}
              onClick={() =>
                onChange(
                  'brands',
                  filters.brands.includes(b.name)
                    ? filters.brands.filter((n) => n !== b.name)
                    : [...filters.brands, b.name],
                )
              }
            >
              {b.name}
            </Checkbox>
          ))}
        </div>
      </Section>

      {/* Price */}
      <Section title="Price">
        <div className="flex items-center gap-2">
          <div className="relative flex-1">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-slate-400">
              Rs.
            </span>
            <input
              type="number"
              min={0}
              max={filters.priceMax ?? priceBounds.max}
              value={filters.priceMin ?? ''}
              onChange={(e) =>
                onChange('priceMin', e.target.value === '' ? null : Number(e.target.value))
              }
              placeholder={`Min (${priceBounds.min})`}
              className="w-full rounded-lg border border-slate-200 py-2 pl-7 pr-3 text-sm text-navy-950 placeholder:text-slate-400 focus:border-accent-500 focus:outline-none focus:ring-1 focus:ring-accent-500"
            />
          </div>
          <span className="shrink-0 text-slate-300">-</span>
          <div className="relative flex-1">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-slate-400">
              Rs.
            </span>
            <input
              type="number"
              min={filters.priceMin ?? priceBounds.min}
              max={priceBounds.max}
              value={filters.priceMax ?? ''}
              onChange={(e) =>
                onChange('priceMax', e.target.value === '' ? null : Number(e.target.value))
              }
              placeholder={`Max (${priceBounds.max})`}
              className="w-full rounded-lg border border-slate-200 py-2 pl-7 pr-3 text-sm text-navy-950 placeholder:text-slate-400 focus:border-accent-500 focus:outline-none focus:ring-1 focus:ring-accent-500"
            />
          </div>
        </div>
        {(filters.priceMin != null || filters.priceMax != null) && (
          <button
            type="button"
            onClick={() => {
              onChange('priceMin', null)
              onChange('priceMax', null)
            }}
            className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-slate-400 hover:text-red-500"
          >
            <X className="size-3" aria-hidden="true" />
            Clear price
          </button>
        )}
      </Section>

      {/* Availability */}
      <Section title="Availability">
        <div className="space-y-0.5">
          {AVAILABILITY_OPTIONS.map((opt) => (
            <Radio
              key={opt.value}
              active={filters.availability === opt.value}
              onClick={() => onChange('availability', opt.value)}
            >
              {opt.label}
            </Radio>
          ))}
        </div>
      </Section>

      {/* Discount */}
      <Section title="Discount">
        <div className="space-y-0.5">
          {DISCOUNT_OPTIONS.map((opt) => (
            <Radio
              key={opt.value}
              active={filters.minDiscount === opt.value}
              onClick={() => onChange('minDiscount', opt.value)}
            >
              {opt.label}
            </Radio>
          ))}
        </div>
      </Section>

      {/* Clear */}
      {activeCount > 0 && (
        <button
          type="button"
          onClick={onClear}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-600"
        >
          <X className="size-4" aria-hidden="true" />
          Clear all filters
        </button>
      )}
    </div>
  )
}

export default FilterPanel
