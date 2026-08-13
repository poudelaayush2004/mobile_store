import { create } from 'zustand'
import initialProducts from '../data/adminProducts'

function createSku(product) {
  const brand = product.brand.slice(0, 3).toUpperCase()
  const category = product.category.slice(0, 3).toUpperCase()
  return `${brand}-${category}-${String(product.id).padStart(4, '0')}`
}

const useAdminProductStore = create((set) => ({
  products: initialProducts,

  addProduct: (data) => set((state) => {
    const id = Math.max(0, ...state.products.map((product) => product.id)) + 1
    const price = Number(data.price)
    const discount = Number(data.discount) || 0
    const stock = Number(data.stock)
    const product = {
      id,
      name: data.name,
      brand: data.brand,
      category: data.category,
      price,
      originalPrice: discount > 0 ? Math.round(price / (1 - discount / 100)) : null,
      stock,
      status: stock > 0 ? 'active' : 'out_of_stock',
      sku: createSku({ ...data, id }),
      createdAt: new Date().toISOString(),
      image: null,
    }
    return { products: [...state.products, product] }
  }),

  updateProduct: (id, data) => set((state) => ({
    products: state.products.map((product) => {
      if (product.id !== Number(id)) return product
      const price = Number(data.price)
      const discount = Number(data.discount) || 0
      const stock = Number(data.stock)
      const updated = {
        ...product,
        name: data.name,
        brand: data.brand,
        category: data.category,
        price,
        originalPrice: discount > 0 ? Math.round(price / (1 - discount / 100)) : null,
        stock,
        status: stock > 0 ? 'active' : 'out_of_stock',
      }
      return { ...updated, sku: createSku(updated) }
    }),
  })),

  deleteProduct: (id) => set((state) => ({
    products: state.products.filter((product) => product.id !== Number(id)),
  })),

  setStock: (id, stock) => set((state) => ({
    products: state.products.map((product) => product.id === Number(id)
      ? { ...product, stock: Number(stock), status: Number(stock) > 0 ? 'active' : 'out_of_stock', updatedAt: new Date().toISOString() }
      : product),
  })),
}))

export default useAdminProductStore
