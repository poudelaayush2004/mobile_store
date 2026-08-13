import { PackageX, Search, Sparkles, ArrowLeft } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'

function SearchEmptyState({
  query = '',
  hasFilters = false,
  onClearFilters,
  suggestions = [],
}) {
  const navigate = useNavigate()

  if (query && suggestions.length) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-slate-50 px-6 py-20 text-center">
        <Search className="size-12 text-slate-300" aria-hidden="true" />
        <h3 className="mt-4 text-lg font-semibold text-navy-950">
          No results for "{query}"
        </h3>
        <p className="mt-1 max-w-sm text-sm leading-relaxed text-slate-500">
          We couldn&apos;t find any products matching your search. Try one of these
          suggestions:
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          {suggestions.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => navigate(`/search?q=${encodeURIComponent(s)}`)}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-navy-950 transition-colors hover:border-accent-200 hover:bg-accent-50/50 hover:text-accent-700"
            >
              <Search className="size-3.5" aria-hidden="true" />
              {s}
            </button>
          ))}
        </div>
        {hasFilters && onClearFilters && (
          <button
            type="button"
            onClick={onClearFilters}
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-medium text-navy-950 transition-colors hover:border-accent-200 hover:bg-accent-50/50 hover:text-accent-700"
          >
            Clear all filters
          </button>
        )}
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-slate-50 px-6 py-20 text-center">
      {query ? (
        <PackageX className="size-12 text-slate-300" aria-hidden="true" />
      ) : (
        <Sparkles className="size-12 text-slate-300" aria-hidden="true" />
      )}
      <h3 className="mt-4 text-lg font-semibold text-navy-950">
        {query ? 'No products found' : 'Start searching'}
      </h3>
      <p className="mt-1 max-w-sm text-sm leading-relaxed text-slate-500">
        {query
          ? 'Try adjusting your filters or search terms to find what you&apos;re looking for.'
          : 'Type in the search bar above to find phones, tablets, accessories, and more.'}
      </p>
      {hasFilters && onClearFilters && (
        <button
          type="button"
          onClick={onClearFilters}
          className="mt-6 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-medium text-navy-950 transition-colors hover:border-accent-200 hover:bg-accent-50/50 hover:text-accent-700"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Clear all filters
        </button>
      )}
      {!query && (
        <Link
          to="/products"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-navy-950 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-600"
        >
          Browse all products
        </Link>
      )}
    </div>
  )
}

export default SearchEmptyState