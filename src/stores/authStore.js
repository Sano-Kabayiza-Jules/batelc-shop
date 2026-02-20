import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)
  const isAuthenticated = ref(false)

  const login = (email, password) => {
    // Demo credentials
    if (email === 'admin@shop.com' && password === 'admin123') {
      user.value = { 
        email, 
        role: 'admin', 
        name: 'Admin User',
        id: 1
      }
      isAuthenticated.value = true
      return true
    } else if (email === 'user@shop.com' && password === 'user123') {
      user.value = { 
        email, 
        role: 'user', 
        name: 'Regular User',
        id: 2
      }
      isAuthenticated.value = true
      return true
    }
    return false
  }

  const logout = () => {
    user.value = null
    isAuthenticated.value = false
  }

  return {
    user,
    isAuthenticated,
    login,
    logout
  }
})