import { create } from 'zustand'
import productsData from '../data/products'
import categories from '../data/categories'
import { newArrivalIds } from '../data/products'
import {
  DEFAULT_FILTERS,
  getPriceBounds,
  getBrands,
  filterProducts,
  sortProducts,
  countActiveFilters,
} from '../utils/productFilters'

const PRODUCTS_PER_PAGE = 12

const priceBounds = getPriceBounds(productsData)
const brands = getBrands(productsData)

const useProductStore = create((set, get) => ({
  // Raw data (read-only, swap these for API calls later)
  products: productsData,
  categories,
  newArrivalIds,
  priceBounds,
  brands,

  // Filter / sort / pagination state
  filters: { ...DEFAULT_FILTERS },
  sort: 'featured',
  page: 1,

  setFilters: (filters) => set({ filters, page: 1 }),
  updateFilter: (key, value) =>
    set((state) => ({ filters: { ...state.filters, [key]: value }, page: 1 })),
  clearFilters: () => set({ filters: { ...DEFAULT_FILTERS }, page: 1 }),
  setSort: (sort) => set({ sort, page: 1 }),
  setPage: (page) => set({ page }),

  // Derived selectors
  getFiltered: () => {
    const { products, filters, sort } = get()
    let list = filterProducts(products, filters)
    return sortProducts(list, sort, newArrivalIds)
  },

  getPaginated: () => {
    const { page } = get()
    const filtered = get().getFiltered()
    const start = (page - 1) * PRODUCTS_PER_PAGE
    return filtered.slice(start, start + PRODUCTS_PER_PAGE)
  },

  getTotalPages: () => {
    const filtered = get().getFiltered()
    return Math.max(1, Math.ceil(filtered.length / PRODUCTS_PER_PAGE))
  },

  getActiveFilterCount: () => countActiveFilters(get().filters),

  addProduct: (data) => set((state) => {
    const newProduct = {
      id: Math.max(...state.products.map((p) => p.id)) + 1,
      name: data.name,
      brand: data.brand,
      category: data.category,
      price: data.price,
      originalPrice: data.discount > 0
        ? Math.round(data.price / (1 - data.discount / 100))
        : null,
      badge: null,
      inStock: data.stock > 0,
      image: null,
      stock: data.stock,
      description: data.description,
      specifications: data.specifications || '',
      featured: data.featured,
    }
    return { products: [...state.products, newProduct] }
  }),

  getProductById: (id) => get().products.find((p) => p.id === Number(id)),
}))

export { PRODUCTS_PER_PAGE }
export default useProductStore
