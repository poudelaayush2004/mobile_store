export const storeSettings = {
  storeName: 'AP Store',
  storeEmail: 'admin@apstore.com',
  phone: '+977 1-4567890',
  address: 'Kathmandu, Nepal',
  currency: 'NPR',
  taxRate: 13,
  freeShippingThreshold: 5000,
  standardShippingFee: 150,
  logo: null,
}

export const userAccounts = [
  { id: 1, name: 'Aayush Poudel', email: 'admin@apstore.com', role: 'Administrator', status: 'active', lastLogin: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString() },
  { id: 2, name: 'Sita Sharma', email: 'sita@apstore.com', role: 'Store Manager', status: 'active', lastLogin: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString() },
  { id: 3, name: 'Bikash Thapa', email: 'bikash@apstore.com', role: 'Sales Staff', status: 'active', lastLogin: new Date(Date.now() - 26 * 60 * 60 * 1000).toISOString() },
  { id: 4, name: 'Anil Gurung', email: 'anil@apstore.com', role: 'Delivery Staff', status: 'inactive', lastLogin: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000).toISOString() },
]

export const roles = [
  'Administrator',
  'Store Manager',
  'Sales Staff',
  'Inventory Staff',
  'Delivery Staff',
]

/* Permission matrix keyed by resource → {view, add, edit, delete} */
export const permissionMatrix = {
  Products: { view: true, add: true, edit: true, delete: true },
  Orders: { view: true, add: false, edit: true, delete: false },
  Customers: { view: true, add: false, edit: true, delete: false },
  Employees: { view: true, add: true, edit: true, delete: true },
  Reports: { view: true, add: false, edit: false, delete: false },
  Settings: { view: true, add: false, edit: true, delete: false },
}
