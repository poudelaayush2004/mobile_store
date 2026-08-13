import adminProducts from '../data/adminProducts'
import adminCategories from '../data/adminCategories'

/* ── Product service – mock implementation, ready for API swap ──────── */

export async function getProducts() {
  // return api.get('/products').then(r => r.data)
  return adminProducts
}

export async function getProductById(id) {
  // return api.get(`/products/${id}`).then(r => r.data)
  return adminProducts.find((p) => p.id === Number(id))
}

export async function createProduct(data) {
  // return api.post('/products', data).then(r => r.data)
  const newProduct = {
    id: Math.max(...adminProducts.map((p) => p.id)) + 1,
    ...data,
    sku: data.sku || `${data.brand.substring(0, 3).toUpperCase()}-${data.category.substring(0, 3).toUpperCase()}-${String(Date.now()).slice(-4)}`,
    createdAt: new Date().toISOString(),
  }
  return newProduct
}

export async function updateProduct(id, data) {
  // return api.put(`/products/${id}`, data).then(r => r.data)
  return { id: Number(id), ...data }
}

export async function deleteProduct(_id) {
  // return api.delete(`/products/${id}`)
  return { success: true }
}

export async function getCategories() {
  // return api.get('/categories').then(r => r.data)
  return adminCategories
}

export async function createCategory(data) {
  // return api.post('/categories', data).then(r => r.data)
  return { id: `cat-${Date.now()}`, ...data }
}

export async function updateCategory(id, data) {
  // return api.put(`/categories/${id}`, data).then(r => r.data)
  return { id, ...data }
}

export async function deleteCategory(_id) {
  // return api.delete(`/categories/${id}`)
  return { success: true }
}
