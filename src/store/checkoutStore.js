import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const DELIVERY_METHODS = [
  {
    id: 'standard',
    label: 'Standard Delivery',
    description: '3-5 business days',
    price: 0,
    estimatedDays: '3-5 business days',
    icon: 'Truck',
  },
  {
    id: 'express',
    label: 'Express Delivery',
    description: '1-2 business days',
    price: 5,
    estimatedDays: '1-2 business days',
    icon: 'Zap',
  },
  {
    id: 'pickup',
    label: 'Store Pickup',
    description: 'Ready in 2 hours',
    price: 0,
    estimatedDays: 'Ready in 2 hours',
    icon: 'Store',
  },
]

const initialOrder = null

const useCheckoutStore = create(
  persist(
    (set) => ({
      step: 1,
      customerInfo: {
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
      },
      shippingAddress: {
        firstName: '',
        lastName: '',
        addressLine1: '',
        addressLine2: '',
        city: '',
        state: '',
        zipCode: '',
        country: 'Nepal',
        phone: '',
      },
      deliveryMethod: 'standard',
      paymentMethod: 'cod',
      order: initialOrder,

      setStep: (step) => set({ step }),
      nextStep: () => set((state) => ({ step: Math.min(state.step + 1, 5) })),
      prevStep: () => set((state) => ({ step: Math.max(state.step - 1, 1) })),

      setCustomerInfo: (customerInfo) => set({ customerInfo }),
      setShippingAddress: (shippingAddress) => set({ shippingAddress }),
      setDeliveryMethod: (deliveryMethod) => set({ deliveryMethod }),
      setPaymentMethod: (paymentMethod) => set({ paymentMethod }),

      setOrder: (order) => set({ order }),

      resetCheckout: () =>
        set({
          step: 1,
          customerInfo: {
            firstName: '',
            lastName: '',
            email: '',
            phone: '',
          },
          shippingAddress: {
            firstName: '',
            lastName: '',
            addressLine1: '',
            addressLine2: '',
            city: '',
            state: '',
            zipCode: '',
            country: 'Nepal',
            phone: '',
          },
          deliveryMethod: 'standard',
          paymentMethod: 'cod',
          order: initialOrder,
        }),
    }),
    {
      name: 'ap-store-checkout',
    },
  ),
)

export const selectCheckoutCustomerInfo = (state) => state.customerInfo
export const selectCheckoutShippingAddress = (state) => state.shippingAddress
export const selectCheckoutDeliveryMethod = (state) => state.deliveryMethod
export const selectCheckoutPaymentMethod = (state) => state.paymentMethod
export const selectCheckoutOrder = (state) => state.order

export const selectShippingPrice = (state) => {
  const method = DELIVERY_METHODS.find((m) => m.id === state.deliveryMethod)
  return method ? method.price : 0
}

export default useCheckoutStore