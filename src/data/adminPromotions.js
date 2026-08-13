import adminProducts from './adminProducts'

const now = Date.now()
const DAY = 24 * 60 * 60 * 1000

const promotions = [
  {
    id: 1,
    name: 'Summer Sale',
    discount: 20,
    discountType: 'percent',
    startDate: new Date(now - 10 * DAY).toISOString(),
    endDate: new Date(now + 20 * DAY).toISOString(),
    productIds: [1, 2, 3, 4],
    status: 'active',
    description: 'Up to 20% off on all smartphones',
  },
  {
    id: 2,
    name: 'New Year Offer',
    discount: 15,
    discountType: 'percent',
    startDate: new Date(now + 15 * DAY).toISOString(),
    endDate: new Date(now + 45 * DAY).toISOString(),
    productIds: [12, 13, 14, 15],
    status: 'scheduled',
    description: '15% off on tablets for the new year',
  },
  {
    id: 3,
    name: 'Accessory Bundle',
    discount: 10,
    discountType: 'percent',
    startDate: new Date(now - 40 * DAY).toISOString(),
    endDate: new Date(now - 5 * DAY).toISOString(),
    productIds: [5, 6, 20, 21],
    status: 'expired',
    description: '10% off on accessory bundles',
  },
]

export const PROMO_STATUSES = {
  active: { label: 'Active', badge: 'bg-emerald-50 text-emerald-700', dot: 'bg-emerald-500' },
  scheduled: { label: 'Scheduled', badge: 'bg-blue-50 text-blue-700', dot: 'bg-blue-500' },
  expired: { label: 'Expired', badge: 'bg-slate-100 text-slate-600', dot: 'bg-slate-400' },
}

export function getPromotionProducts(promo) {
  return adminProducts.filter((p) => promo.productIds.includes(p.id))
}

export default promotions
