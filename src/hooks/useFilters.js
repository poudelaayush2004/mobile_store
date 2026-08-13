import { useCallback, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'

const PARAM_MAP = {
  priceMin: 'min',
  priceMax: 'max',
  availability: 'avail',
  minDiscount: 'discount',
}

function parseNum(value) {
  if (value == null || value === '') return null
  const n = Number(value)
  return Number.isFinite(n) ? n : null
}

function useFilters() {
  const [searchParams, setSearchParams] = useSearchParams()

  const sort = searchParams.get('sort') || 'featured'
  const rawPage = parseInt(searchParams.get('page') || '1', 10)
  const page = Number.isFinite(rawPage) && rawPage > 0 ? rawPage : 1

  const filters = useMemo(
    () => ({
      category: searchParams.get('category') || '',
      brands: searchParams.getAll('brand'),
      priceMin: parseNum(searchParams.get('min')),
      priceMax: parseNum(searchParams.get('max')),
      availability: searchParams.get('avail') || 'all',
      minDiscount: parseNum(searchParams.get('discount')) || 0,
    }),
    [searchParams],
  )

  const updateParams = useCallback(
    (updates) => {
      setSearchParams((prev) => {
        const next = new URLSearchParams(prev)
        for (const [key, value] of Object.entries(updates)) {
          if (Array.isArray(value)) {
            next.delete(key)
            for (const v of value) {
              if (v !== null && v !== undefined && v !== '') next.append(key, v)
            }
          } else if (value === null || value === undefined || value === '') {
            next.delete(key)
          } else {
            next.set(key, String(value))
          }
        }
        return next
      })
    },
    [setSearchParams],
  )

  const updateFilter = useCallback(
    (key, value) => {
      const paramKey = key === 'brands' ? 'brand' : PARAM_MAP[key] || key
      updateParams({ [paramKey]: value, page: null })
    },
    [updateParams],
  )

  const handleSortChange = useCallback(
    (value) => updateParams({ sort: value, page: null }),
    [updateParams],
  )

  const handlePageChange = useCallback(
    (p, onScroll = true) => {
      updateParams({ page: p > 1 ? p : null })
      if (onScroll) window.scrollTo({ top: 0, behavior: 'smooth' })
    },
    [updateParams],
  )

  const clearFilters = useCallback(
    (preserveKeys = ['category']) => {
      setSearchParams((prev) => {
        const next = new URLSearchParams()
        for (const key of preserveKeys) {
          const val = prev.get(key)
          if (val) next.set(key, val)
        }
        return next
      })
    },
    [setSearchParams],
  )

  return { filters, sort, page, updateFilter, handleSortChange, handlePageChange, clearFilters }
}

export default useFilters
