import { create } from 'zustand'

const initialNotifications = [
  { id: 1, type: 'order', title: 'New order received', message: 'Order #AP-845291-2031 has been placed', time: '2 min ago', unread: true },
  { id: 2, type: 'stock', title: 'Low stock alert', message: 'AirPods Max USB-C is running low (3 left)', time: '15 min ago', unread: true },
  { id: 3, type: 'order', title: 'Order shipped', message: 'Order #AP-739102-5817 has been shipped', time: '1 hour ago', unread: false },
  { id: 4, type: 'system', title: 'System update', message: 'Scheduled maintenance tonight at 2 AM', time: '3 hours ago', unread: false },
]

const useAdminNotificationStore = create((set) => ({
  notifications: initialNotifications,

  markAsRead: (id) => set((state) => ({
    notifications: state.notifications.map((notification) => (
      notification.id === id ? { ...notification, unread: false } : notification
    )),
  })),

  markAllAsRead: () => set((state) => ({
    notifications: state.notifications.map((notification) => ({ ...notification, unread: false })),
  })),
}))

export default useAdminNotificationStore
