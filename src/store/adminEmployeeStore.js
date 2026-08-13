import { create } from 'zustand'
import initialEmployees from '../data/adminEmployees'

const useAdminEmployeeStore = create((set) => ({
  employees: initialEmployees,
  addEmployee: (data) => set((state) => ({ employees: [...state.employees, { id: Math.max(...state.employees.map((employee) => employee.id)) + 1, ...data, attendance: 100, joiningDate: new Date(data.joiningDate).toISOString() }] })),
  updateEmployee: (id, data) => set((state) => ({ employees: state.employees.map((employee) => employee.id === Number(id) ? { ...employee, ...data, joiningDate: new Date(data.joiningDate).toISOString() } : employee) })),
}))

export default useAdminEmployeeStore
