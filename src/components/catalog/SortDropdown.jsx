import { ArrowUpDown, ChevronDown } from 'lucide-react'
import { SORT_OPTIONS } from '../../utils/productFilters'

function SortDropdown({ value, onChange, options = SORT_OPTIONS }) {
  return (
    <div className="inline-flex items-center gap-2">
      <ArrowUpDown className="hidden size-4 text-slate-400 sm:block" aria-hidden="true" />
      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="cursor-pointer appearance-none rounded-xl border border-slate-200 bg-white py-2.5 pl-3 pr-9 text-sm font-medium text-navy-950 transition-colors hover:border-slate-300 focus:border-accent-500 focus:outline-none focus:ring-1 focus:ring-accent-500"
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <ChevronDown
          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 size-4 text-slate-400"
          aria-hidden="true"
        />
      </div>
    </div>
  )
}

export default SortDropdown