import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const initialProfile = {
  firstName: 'Ramesh',
  lastName: 'Karki',
  email: 'ramesh@example.com',
  phone: '+977 9801234567',
  gender: 'male',
  avatar: null,
}

const initialAddresses = [
  {
    id: 'addr-1',
    label: 'Home',
    firstName: 'Ramesh',
    lastName: 'Karki',
    addressLine1: 'New Baneshwor-14',
    addressLine2: '',
    city: 'Kathmandu',
    state: 'Bagmati',
    zipCode: '44600',
    country: 'Nepal',
    phone: '+977 9801234567',
    isDefault: true,
  },
  {
    id: 'addr-2',
    label: 'Office',
    firstName: 'Ramesh',
    lastName: 'Karki',
    addressLine1: 'Durbar Marg-8',
    addressLine2: 'Near Ratna Park',
    city: 'Kathmandu',
    state: 'Bagmati',
    zipCode: '44600',
    country: 'Nepal',
    phone: '+977 9801234567',
    isDefault: false,
  },
]

const useAccountStore = create(
  persist(
    (set) => ({
      profile: { ...initialProfile },
      addresses: [...initialAddresses],

      // ── Profile ───────────────────────────────────────────────────
      updateProfile: (updates) =>
        set((state) => ({
          profile: { ...state.profile, ...updates },
        })),

      resetProfile: () => set({ profile: { ...initialProfile } }),

      // ── Addresses ─────────────────────────────────────────────────
      addAddress: (address) =>
        set((state) => {
          const id = `addr-${Date.now()}`
          const isFirst = state.addresses.length === 0
          const newAddress = { ...address, id, isDefault: isFirst }
          const addresses = isFirst
            ? [newAddress]
            : state.addresses.map((a) => ({ ...a, isDefault: false })).concat(newAddress)
          return { addresses }
        }),

      updateAddress: (id, updates) =>
        set((state) => ({
          addresses: state.addresses.map((a) =>
            a.id === id ? { ...a, ...updates } : a,
          ),
        })),

      removeAddress: (id) =>
        set((state) => {
          const addresses = state.addresses.filter((a) => a.id !== id)
          if (addresses.length > 0 && !addresses.some((a) => a.isDefault)) {
            addresses[0].isDefault = true
          }
          return { addresses }
        }),

      setDefaultAddress: (id) =>
        set((state) => ({
          addresses: state.addresses.map((a) => ({
            ...a,
            isDefault: a.id === id,
          })),
        })),
    }),
    {
      name: 'ap-store-account',
    },
  ),
)

export default useAccountStore
