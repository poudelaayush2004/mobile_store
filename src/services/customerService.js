import adminCustomers from '../data/adminCustomers'

export async function getCustomers() {
  // return api.get('/customers').then(r => r.data)
  return adminCustomers
}

export async function getCustomerById(id) {
  // return api.get(`/customers/${id}`).then(r => r.data)
  return adminCustomers.find((c) => c.id === Number(id))
}

export async function getCustomerStats() {
  // return api.get('/customers/stats').then(r => r.data)
  return {
    total: adminCustomers.length,
    active: adminCustomers.filter((c) => c.status === 'active').length,
    inactive: adminCustomers.filter((c) => c.status === 'inactive').length,
  }
}
