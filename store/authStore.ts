import { create } from 'zustand'
import { User } from '@/types'
import { storage } from '@/lib/utils/localStorage'

interface AuthStore {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (email: string, password: string) => Promise<boolean>
  register: (name: string, email: string, password: string) => Promise<boolean>
  logout: () => void
  initialize: () => void
}

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: true,

  initialize: () => {
    const user = storage.getUser()
    set({ user, isAuthenticated: !!user, isLoading: false })
  },

  login: async (email: string, password: string) => {
    // Demo authentication
    // In real app, this would call an API
    try {
      const role = email === 'admin@test.com' ? 'admin' : 'student'

      const user: User = {
        id: Math.random().toString(36).substr(2, 9),
        email,
        name: email.split('@')[0],
        role,
        createdAt: new Date().toISOString()
      }

      storage.setUser(user)
      set({ user, isAuthenticated: true })
      return true
    } catch (error) {
      return false
    }
  },

  register: async (name: string, email: string, password: string) => {
    // Demo registration
    try {
      const user: User = {
        id: Math.random().toString(36).substr(2, 9),
        email,
        name,
        role: 'student',
        createdAt: new Date().toISOString()
      }

      storage.setUser(user)
      set({ user, isAuthenticated: true })
      return true
    } catch (error) {
      return false
    }
  },

  logout: () => {
    storage.removeUser()
    set({ user: null, isAuthenticated: false })
  }
}))
