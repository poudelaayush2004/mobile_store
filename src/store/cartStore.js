import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { toast } from '../components/ui/Toast'

export const MAX_CART_QUANTITY = 10

const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],

      addItem: (product, quantity = 1) => {
        set((state) => {
          const existing = state.items.find((i) => i.id === product.id)
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.id === product.id
                  ? { ...i, quantity: Math.min(i.quantity + quantity, MAX_CART_QUANTITY) }
                  : i,
              ),
            }
          }
          return { items: [...state.items, { ...product, quantity: Math.min(quantity, MAX_CART_QUANTITY) }] }
        })
        toast.success(`${product.name} added to cart`)
      },

      removeItem: (productId) =>
        set((state) => ({
          items: state.items.filter((i) => i.id !== productId),
        })),

      updateQuantity: (productId, quantity) =>
        set((state) => ({
          items: state.items.map((i) =>
            i.id === productId
              ? { ...i, quantity: Math.max(1, Math.min(quantity, MAX_CART_QUANTITY)) }
              : i,
          ),
        })),

      increaseQuantity: (productId) =>
        set((state) => ({
          items: state.items.map((i) =>
            i.id === productId && i.quantity < MAX_CART_QUANTITY
              ? { ...i, quantity: i.quantity + 1 }
              : i,
          ),
        })),

      decreaseQuantity: (productId) =>
        set((state) => ({
          items: state.items.map((i) =>
            i.id === productId && i.quantity > 1
              ? { ...i, quantity: i.quantity - 1 }
              : i,
          ),
        })),

      clearCart: () => set({ items: [] }),

      getSubtotal: () =>
        get().items.reduce((sum, item) => sum + item.price * item.quantity, 0),

      getDiscount: () =>
        get().items.reduce(
          (sum, item) =>
            sum +
            (item.originalPrice
              ? (item.originalPrice - item.price) * item.quantity
              : 0),
          0,
        ),

      getTax: () => {
        const subtotal = get().getSubtotal()
        return Math.round(subtotal * 0.08 * 100) / 100
      },

      getTotal: () => {
        const subtotal = get().getSubtotal()
        const tax = get().getTax()
        return Math.round((subtotal + tax) * 100) / 100
      },

      getItemCount: () =>
        get().items.reduce((sum, item) => sum + item.quantity, 0),
    }),
    {
      name: 'ap-store-cart',
    },
  ),
)

export const selectCartItemCount = (state) =>
  state.items.reduce((sum, item) => sum + item.quantity, 0)

export default useCartStore
