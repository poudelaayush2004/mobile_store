const now = Date.now()
const DAY = 24 * 60 * 60 * 1000

const adminCustomers = [
  {
    id: 1,
    name: 'Ramesh Karki',
    email: 'ramesh@example.com',
    phone: '+977 9801234567',
    orders: 2,
    totalSpent: 1706,
    status: 'active',
    joinedAt: new Date(now - 320 * DAY).toISOString(),
  },
  {
    id: 2,
    name: 'Sita Sharma',
    email: 'sita@example.com',
    phone: '+977 9812345678',
    orders: 2,
    totalSpent: 2061,
    status: 'active',
    joinedAt: new Date(now - 210 * DAY).toISOString(),
  },
  {
    id: 3,
    name: 'Anil Gurung',
    email: 'anil@example.com',
    phone: '+977 9845678901',
    orders: 2,
    totalSpent: 1497,
    status: 'active',
    joinedAt: new Date(now - 150 * DAY).toISOString(),
  },
  {
    id: 4,
    name: 'Rita Maharjan',
    email: 'rita@example.com',
    phone: '+977 9823456789',
    orders: 1,
    totalSpent: 1099,
    status: 'active',
    joinedAt: new Date(now - 95 * DAY).toISOString(),
  },
  {
    id: 5,
    name: 'Bikash Thapa',
    email: 'bikash@example.com',
    phone: '+977 9856789012',
    orders: 2,
    totalSpent: 543,
    status: 'inactive',
    joinedAt: new Date(now - 280 * DAY).toISOString(),
  },
  {
    id: 6,
    name: 'Maya Tamang',
    email: 'maya@example.com',
    phone: '+977 9867890123',
    orders: 1,
    totalSpent: 379,
    status: 'active',
    joinedAt: new Date(now - 40 * DAY).toISOString(),
  },
]

export default adminCustomers

export const CUSTOMER_STATUSES = {
  active: { label: 'Active', badge: 'bg-emerald-50 text-emerald-700', dot: 'bg-emerald-500' },
  inactive: { label: 'Inactive', badge: 'bg-slate-100 text-slate-600', dot: 'bg-slate-400' },
}
