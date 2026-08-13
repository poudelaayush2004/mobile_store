const now = Date.now()
const DAY = 24 * 60 * 60 * 1000

const adminEmployees = [
  {
    id: 1,
    firstName: 'Aayush',
    lastName: 'Poudel',
    email: 'aayush@apstore.com',
    phone: '+977 9801234567',
    role: 'Administrator',
    department: 'Management',
    joiningDate: new Date(now - 720 * DAY).toISOString(),
    status: 'active',
    attendance: 98,
  },
  {
    id: 2,
    firstName: 'Sita',
    lastName: 'Sharma',
    email: 'sita@apstore.com',
    phone: '+977 9812345678',
    role: 'Store Manager',
    department: 'Operations',
    joiningDate: new Date(now - 540 * DAY).toISOString(),
    status: 'active',
    attendance: 96,
  },
  {
    id: 3,
    firstName: 'Bikash',
    lastName: 'Thapa',
    email: 'bikash@apstore.com',
    phone: '+977 9845678901',
    role: 'Sales Staff',
    department: 'Sales',
    joiningDate: new Date(now - 320 * DAY).toISOString(),
    status: 'active',
    attendance: 94,
  },
  {
    id: 4,
    firstName: 'Maya',
    lastName: 'Tamang',
    email: 'maya@apstore.com',
    phone: '+977 9867890123',
    role: 'Sales Staff',
    department: 'Sales',
    joiningDate: new Date(now - 280 * DAY).toISOString(),
    status: 'active',
    attendance: 97,
  },
  {
    id: 5,
    firstName: 'Rita',
    lastName: 'Maharjan',
    email: 'rita@apstore.com',
    phone: '+977 9823456789',
    role: 'Inventory Staff',
    department: 'Inventory',
    joiningDate: new Date(now - 210 * DAY).toISOString(),
    status: 'active',
    attendance: 95,
  },
  {
    id: 6,
    firstName: 'Anil',
    lastName: 'Gurung',
    email: 'anil@apstore.com',
    phone: '+977 9856789012',
    role: 'Delivery Staff',
    department: 'Logistics',
    joiningDate: new Date(now - 150 * DAY).toISOString(),
    status: 'inactive',
    attendance: 92,
  },
]

export const EMPLOYEE_ROLES = [
  'Administrator',
  'Store Manager',
  'Sales Staff',
  'Inventory Staff',
  'Delivery Staff',
]

export const EMPLOYEE_DEPARTMENTS = [
  'Management',
  'Operations',
  'Sales',
  'Inventory',
  'Logistics',
]

export default adminEmployees