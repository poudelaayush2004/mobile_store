import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { getRoleForEmail } from '../utils/adminAccess'

const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      login: async (email, password) => {
        set({ isLoading: true, error: null })
        try {
          // Simulate API call
          await new Promise((resolve) => setTimeout(resolve, 800))

          // Simple validation - in real app this would be server-side
          if (!email || !password) {
            throw new Error('Email and password are required')
          }

          // Simulate user lookup
          const mockUser = {
            id: '1',
            name: 'Ramesh Karki',
            email: email.toLowerCase(),
            role: getRoleForEmail(email),
            avatar: null,
            createdAt: new Date().toISOString(),
          }

          set({
            user: mockUser,
            isAuthenticated: true,
            isLoading: false,
            error: null,
          })

          return { success: true, user: mockUser }
        } catch (error) {
          const message = error instanceof Error ? error.message : 'Login failed'
          set({ isLoading: false, error: message })
          return { success: false, error: message }
        }
      },

      register: async (data) => {
        set({ isLoading: true, error: null })
        try {
          // Simulate API call
          await new Promise((resolve) => setTimeout(resolve, 800))

          // Simple validation
          if (data.password !== data.confirmPassword) {
            throw new Error('Passwords do not match')
          }

          const mockUser = {
            id: Date.now().toString(),
            name: `${data.firstName} ${data.lastName}`,
            email: data.email.toLowerCase(),
            phone: data.phone,
            role: 'Customer',
            avatar: null,
            createdAt: new Date().toISOString(),
          }

          set({
            user: mockUser,
            isAuthenticated: true,
            isLoading: false,
            error: null,
          })

          return { success: true, user: mockUser }
        } catch (error) {
          const message = error instanceof Error ? error.message : 'Registration failed'
          set({ isLoading: false, error: message })
          return { success: false, error: message }
        }
      },

      forgotPassword: async (email) => {
        set({ isLoading: true, error: null })
        try {
          // Simulate API call
          await new Promise((resolve) => setTimeout(resolve, 800))

          if (!email) {
            throw new Error('Email is required')
          }

          set({ isLoading: false, error: null })
          return { success: true }
        } catch (error) {
          const message = error instanceof Error ? error.message : 'Reset request failed'
          set({ isLoading: false, error: message })
          return { success: false, error: message }
        }
      },

      logout: () => {
        set({ user: null, isAuthenticated: false, error: null })
      },

      clearError: () => set({ error: null }),

      updateUser: (updates) => {
        const user = get().user
        if (user) {
          set({ user: { ...user, ...updates } })
        }
      },
    }),
    {
      name: 'ap-store-auth',
      // Only persist user and isAuthenticated, not loading/error state
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    },
  ),
)

export default useAuthStore
