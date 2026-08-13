import { create } from 'zustand'
import { adminCategories } from '../data/categories'
import promotions from '../data/promotions'

const useAdminStore = create((set) => ({
  categories: adminCategories,
  promotions,
  setCategories: (categories) => set({ categories }),
  setPromotions: (promotions) => set({ promotions }),
}))

export default useAdminStore
