import { useEffect } from 'react'
import { useAuthStore } from '@/store/authStore'

export function useAuth() {
  const { user, isAuthenticated, isLoading, login, register, logout, initialize } = useAuthStore()

  useEffect(() => {
    initialize()
  }, [initialize])

  return {
    user,
    isAuthenticated,
    isLoading,
    login,
    register,
    logout,
    isAdmin: user?.role === 'admin'
  }
}
