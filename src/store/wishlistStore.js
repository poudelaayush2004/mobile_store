import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import useCartStore from './cartStore'
import { toast } from '../components/ui/Toast'

const useWishlistStore = create(
  persist(
    (set, get) => ({
      items: [],

      addItem: (product) =>
        set((state) => {
          if (state.items.some((i) => i.id === product.id)) return state
          return { items: [...state.items, product] }
        }),

      removeItem: (productId) =>
        set((state) => ({
          items: state.items.filter((i) => i.id !== productId),
        })),

      isWishlisted: (productId) => get().items.some((i) => i.id === productId),

      toggleWishlist: (product) => {
        const isWishlisted = get().isWishlisted(product.id)
        if (isWishlisted) {
          set((state) => ({
            items: state.items.filter((i) => i.id !== product.id),
          }))
          toast.info(`${product.name} removed from wishlist`)
        } else {
          set((state) => ({ items: [...state.items, product] }))
          toast.info(`${product.name} added to wishlist`)
        }
      },

      moveToCart: (productId) => {
        const product = get().items.find((i) => i.id === productId)
        if (!product) return
        useCartStore.getState().addItem(product, 1)
        set((state) => ({
          items: state.items.filter((i) => i.id !== productId),
        }))
        toast.success(`${product.name} moved to cart`)
      },

      clearWishlist: () => set({ items: [] }),
    }),
    {
      name: 'ap-store-wishlist',
    },
  ),
)

export const selectWishlistItemCount = (state) => state.items.length

export default useWishlistStore
