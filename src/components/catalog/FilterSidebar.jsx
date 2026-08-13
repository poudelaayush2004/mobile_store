import { SlidersHorizontal } from 'lucide-react'
import FilterPanel from './FilterPanel'

function FilterSidebar({ activeCount = 0, ...props }) {
  return (
    <aside className="hidden w-72 shrink-0 lg:block">
      <div className="sticky top-6">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="size-4 text-slate-400" aria-hidden="true" />
            <h2 className="text-sm font-bold text-navy-950">Filters</h2>
          </div>
          {activeCount > 0 && (
            <span className="flex size-5 items-center justify-center rounded-full bg-accent-600 text-[10px] font-bold text-white">
              {activeCount}
            </span>
          )}
        </div>
        <FilterPanel activeCount={activeCount} {...props} />
      </div>
    </aside>
  )
}

export default FilterSidebar