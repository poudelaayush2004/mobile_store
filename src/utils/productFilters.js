export const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
  { value: 'newest', label: 'Newest' },
]

export const RATING_OPTIONS = [
  { value: 0, label: 'All ratings' },
  { value: 4, label: '4★ & up' },
  { value: 4.5, label: '4.5★ & up' },
  { value: 4.8, label: '4.8★ & up' },
]

export const DISCOUNT_OPTIONS = [
  { value: 0, label: 'Any discount' },
  { value: 10, label: '10% & up' },
  { value: 20, label: '20% & up' },
  { value: 30, label: '30% & up' },
]

export const AVAILABILITY_OPTIONS = [
  { value: 'all', label: 'All' },
  { value: 'inStock', label: 'In Stock' },
  { value: 'outOfStock', label: 'Out of Stock' },
]

export const DEFAULT_FILTERS = {
  category: '',
  brands: [],
  priceMin: null,
  priceMax: null,
  availability: 'all',
  minDiscount: 0,
}

export function getPriceBounds(list) {
  const prices = list.map((p) => p.price)
  return { min: Math.min(...prices), max: Math.max(...prices) }
}

export function getBrands(list) {
  const counts = new Map()
  for (const p of list) counts.set(p.brand, (counts.get(p.brand) || 0) + 1)
  return [...counts.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => a.name.localeCompare(b.name))
}

export function discountPercent(product) {
  if (!product.originalPrice || product.originalPrice <= product.price) return 0
  return Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
}

export function matchesFilters(product, filters) {
  const { category, brands, priceMin, priceMax, availability, minDiscount } = filters
  if (category && product.category !== category) return false
  if (brands.length && !brands.includes(product.brand)) return false
  if (priceMin != null && product.price < priceMin) return false
  if (priceMax != null && product.price > priceMax) return false
  if (availability === 'inStock' && !product.inStock) return false
  if (availability === 'outOfStock' && product.inStock) return false
  if (minDiscount && discountPercent(product) < minDiscount) return false
  return true
}

export function filterProducts(list, filters) {
  return list.filter((product) => matchesFilters(product, filters))
}

export function sortProducts(list, sortKey, newestIds = []) {
  const sorted = [...list]
  switch (sortKey) {
    case 'price-low':
      return sorted.sort((a, b) => a.price - b.price || a.id - b.id)
    case 'price-high':
      return sorted.sort((a, b) => b.price - a.price || a.id - b.id)
    case 'newest':
      return sorted.sort((a, b) => {
        const aNew = newestIds.includes(a.id) ? 1 : 0
        const bNew = newestIds.includes(b.id) ? 1 : 0
        return bNew - aNew || b.id - a.id
      })
    default:
      return sorted.sort((a, b) => a.id - b.id)
  }
}

export function matchesSearch(product, query, categoryNameMap = {}) {
  if (!query) return true
  const q = query.toLowerCase().trim()
  if (!q) return true
  const haystack = [
    product.name,
    product.brand,
    product.badge,
    categoryNameMap[product.category],
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase()
  return haystack.includes(q)
}

export function searchProducts(list, query, categoryNameMap = {}) {
  return list.filter((product) => matchesSearch(product, query, categoryNameMap))
}

export function getSearchSuggestions(query, list, categories) {
  const q = query.toLowerCase().trim()
  if (!q) return []

  const seen = new Set()
  const suggestions = []
  const add = (type, label, value, sublabel) => {
    const key = `${type}:${value}`
    if (seen.has(key)) return
    seen.add(key)
    suggestions.push({ type, label, value, sublabel })
  }

  for (const cat of categories) {
    if (cat.name.toLowerCase().includes(q)) add('category', cat.name, cat.id)
  }
  for (const b of getBrands(list)) {
    if (b.name.toLowerCase().includes(q)) add('brand', b.name, b.name)
  }
  for (const p of list) {
    if (p.name.toLowerCase().includes(q)) {
      add('product', p.name, p.id, `${p.brand} · ${formatMoney(p.price)}`)
      if (suggestions.length >= 8) break
    }
  }
  return suggestions.slice(0, 8)
}

export function buildCategoryNameMap(categories) {
  const map = {}
  for (const cat of categories) map[cat.id] = cat.name
  return map
}

export function countActiveFilters(filters) {
  let count = 0
  if (filters.category) count++
  if (filters.brands.length) count++
  if (filters.priceMin != null) count++
  if (filters.priceMax != null) count++
  if (filters.availability !== 'all') count++
  if (filters.minDiscount) count++
  return count
}
import { formatMoney } from './orderStatus'
