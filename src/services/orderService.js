import adminOrders from '../data/adminOrders'

export async function getOrders() {
  // return api.get('/orders').then(r => r.data)
  return adminOrders
}

export async function getOrderById(id) {
  // return api.get(`/orders/${id}`).then(r => r.data)
  return adminOrders.find((o) => o.id === id)
}

export async function updateOrderStatus(id, status) {
  // return api.patch(`/orders/${id}`, { status }).then(r => r.data)
  return { ...adminOrders.find((o) => o.id === id), status }
}

export async function getOrderStats() {
  // return api.get('/orders/stats').then(r => r.data)
  return {
    total: adminOrders.length,
    processing: adminOrders.filter((o) => o.status === 'processing').length,
    shipped: adminOrders.filter((o) => o.status === 'shipped').length,
    delivered: adminOrders.filter((o) => o.status === 'delivered').length,
    cancelled: adminOrders.filter((o) => o.status === 'cancelled').length,
  }
}
