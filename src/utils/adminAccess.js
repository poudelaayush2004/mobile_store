export const ADMIN_ROLE = 'Administrator'

const staffRoles = new Set([
  'Administrator',
  'Store Manager',
  'Sales Staff',
  'Inventory Staff',
  'Delivery Staff',
])

const roleModules = {
  Administrator: ['*'],
  'Store Manager': ['Dashboard', 'Products', 'Categories', 'Inventory', 'Orders', 'Customers', 'Sales', 'Reports', 'Promotions'],
  'Sales Staff': ['Dashboard', 'Products', 'Orders', 'Customers', 'Sales'],
  'Inventory Staff': ['Dashboard', 'Products', 'Categories', 'Inventory'],
  'Delivery Staff': ['Dashboard', 'Orders'],
}

const pathModules = [
  ['/admin/settings', 'Settings'],
  ['/admin/employees', 'Employees'],
  ['/admin/reports', 'Reports'],
  ['/admin/promotions', 'Promotions'],
  ['/admin/inventory', 'Inventory'],
  ['/admin/customers', 'Customers'],
  ['/admin/categories', 'Categories'],
  ['/admin/products/categories', 'Categories'],
  ['/admin/products', 'Products'],
  ['/admin/orders', 'Orders'],
  ['/admin/sales', 'Sales'],
]

export function getRoleForEmail(email = '') {
  const rolesByEmail = {
    'admin@apstore.com': 'Administrator',
    'sita@apstore.com': 'Store Manager',
    'bikash@apstore.com': 'Sales Staff',
    'inventory@apstore.com': 'Inventory Staff',
    'delivery@apstore.com': 'Delivery Staff',
  }
  return rolesByEmail[email.toLowerCase()] || 'Customer'
}

export function isStaffRole(role) {
  return staffRoles.has(role)
}

export function getAdminModule(pathname) {
  if (pathname === '/admin' || pathname === '/admin/') return 'Dashboard'
  return pathModules.find(([path]) => pathname.startsWith(path))?.[1] || null
}

export function canAccessAdminModule(role, module) {
  const modules = roleModules[role] || []
  return modules.includes('*') || modules.includes(module)
}

export function canAccessAdminPath(role, pathname) {
  const module = getAdminModule(pathname)
  return Boolean(module) && canAccessAdminModule(role, module)
}
