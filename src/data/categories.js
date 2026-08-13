const categories = [
  { id: 'smartphones', name: 'Smartphones', icon: 'Smartphone', color: '#0e1730', bg: '#dbe4f0', slug: 'smartphones' },
  { id: 'earphones', name: 'Earphones', icon: 'Headphones', color: '#7c3aed', bg: '#ede9fe', slug: 'earphones' },
  { id: 'airpods', name: 'AirPods', icon: 'Headphones', color: '#0369a1', bg: '#e0f2fe', slug: 'airpods' },
  { id: 'tablets', name: 'Tablets', icon: 'Tablet', color: '#0e1730', bg: '#dbe4f0', slug: 'tablets' },
  { id: 'headphones', name: 'Headphones', icon: 'Headphones', color: '#7c3aed', bg: '#ede9fe', slug: 'headphones' },
  { id: 'chargers', name: 'Chargers', icon: 'Zap', color: '#d97706', bg: '#fef3c7', slug: 'chargers' },
  { id: 'powerbanks', name: 'Powerbanks', icon: 'BatteryCharging', color: '#059669', bg: '#d1fae5', slug: 'powerbanks' },
]

export const adminCategories = [
  ...categories.map((category, index) => ({ ...category, products: [4, 4, 3, 4, 4, 4, 1][index], status: 'active' })),
  { id: 'accessories', name: 'Accessories', icon: 'Boxes', color: '#064BD4', bg: '#EDF3FC', slug: 'accessories', products: 0, status: 'inactive' },
]

export default categories
