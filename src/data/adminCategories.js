import adminProducts from './adminProducts'

/* Enrich categories with product counts and status for admin management */
const baseCategories = [
  { id: 'smartphones', name: 'Smartphones', icon: 'Smartphone', color: '#0e1730', bg: '#dbe4f0' },
  { id: 'earphones', name: 'Earphones', icon: 'Headphones', color: '#7c3aed', bg: '#ede9fe' },
  { id: 'airpods', name: 'AirPods', icon: 'Headphones', color: '#0369a1', bg: '#e0f2fe' },
  { id: 'tablets', name: 'Tablets', icon: 'Tablet', color: '#0e1730', bg: '#dbe4f0' },
  { id: 'headphones', name: 'Headphones', icon: 'Headphones', color: '#7c3aed', bg: '#ede9fe' },
  { id: 'chargers', name: 'Chargers', icon: 'Zap', color: '#d97706', bg: '#fef3c7' },
]

export default baseCategories.map((cat) => ({
  ...cat,
  productCount: adminProducts.filter((p) => p.category === cat.id).length,
  status: 'active',
  createdAt: new Date(Date.now() - Math.random() * 180 * 24 * 60 * 60 * 1000).toISOString(),
}))