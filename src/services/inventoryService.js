import adminProducts from '../data/adminProducts'

export async function getInventory() {
  // return api.get('/inventory').then(r => r.data)
  return adminProducts.map((p) => ({
    id: p.id,
    name: p.name,
    sku: p.sku,
    category: p.category,
    currentStock: p.stock,
    minimumStock: 5,
    status: p.stock === 0 ? 'out_of_stock' : p.stock <= 5 ? 'low_stock' : 'in_stock',
    lastUpdated: p.createdAt,
  }))
}

export async function adjustStock(id, newStock) {
  // return api.patch(`/inventory/${id}`, { stock: newStock }).then(r => r.data)
  return { id: Number(id), currentStock: newStock }
}
