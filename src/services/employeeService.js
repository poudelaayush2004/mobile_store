import adminEmployees from '../data/adminEmployees'

export async function getEmployees() {
  // return api.get('/employees').then(r => r.data)
  return adminEmployees
}

export async function getEmployeeById(id) {
  // return api.get(`/employees/${id}`).then(r => r.data)
  return adminEmployees.find((e) => e.id === Number(id))
}

export async function createEmployee(data) {
  // return api.post('/employees', data).then(r => r.data)
  return { id: Math.max(...adminEmployees.map((e) => e.id)) + 1, ...data }
}

export async function updateEmployee(id, data) {
  // return api.put(`/employees/${id}`, data).then(r => r.data)
  return { id: Number(id), ...data }
}

export async function deleteEmployee(_id) {
  // return api.delete(`/employees/${id}`)
  return { success: true }
}
