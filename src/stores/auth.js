import { defineStore } from 'pinia'
import { ref } from 'vue'

const VALID_EMAIL = 'admin@example.com'
const VALID_PASSWORD = 'Password123!'

export const useAuthStore = defineStore('auth', () => {
  const isAuthenticated = ref(!!localStorage.getItem('auth_token'))
  const user = ref(isAuthenticated.value ? { name: 'Admin', email: VALID_EMAIL } : null)

  async function login(email, password) {
    await new Promise(resolve => setTimeout(resolve, 800))
    if (email === VALID_EMAIL && password === VALID_PASSWORD) {
      const token = 'mock-jwt-token-' + Date.now()
      localStorage.setItem('auth_token', token)
      isAuthenticated.value = true
      user.value = { name: 'Admin', email }
      return { success: true }
    }
    return { success: false, error: 'Invalid email or password. Please try again.' }
  }

  function logout() {
    localStorage.removeItem('auth_token')
    isAuthenticated.value = false
    user.value = null
  }

  return { isAuthenticated, user, login, logout }
})
