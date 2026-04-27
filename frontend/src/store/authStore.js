import { create } from 'zustand'
import { api } from '../services/api'

export const useAuthStore = create((set, get) => ({
  isAuthenticated: false,
  user: null,
  token: localStorage.getItem('token'),
  loading: false,
  error: null,

  setToken: (token) => {
    if (token) {
      localStorage.setItem('token', token)
    } else {
      localStorage.removeItem('token')
    }
    set({ token })
  },

  login: async (username, password) => {
    set({ loading: true, error: null })
    try {
      const response = await api.post('/auth/login', { username, password })
      const { access_token } = response.data
      
      get().setToken(access_token)
      
      const userResponse = await api.get('/users/me')
      set({
        isAuthenticated: true,
        user: userResponse.data,
        loading: false
      })
      
      return { success: true }
    } catch (error) {
      const message = error.response?.data?.detail || '登录失败'
      set({ error: message, loading: false })
      return { success: false, error: message }
    }
  },

  register: async (username, email, password) => {
    set({ loading: true, error: null })
    try {
      await api.post('/auth/register', { username, email, password })
      
      const loginResult = await get().login(username, password)
      
      if (loginResult.success) {
        set({ loading: false })
        return { success: true }
      } else {
        throw new Error(loginResult.error)
      }
    } catch (error) {
      const message = error.response?.data?.detail || error.message || '注册失败'
      set({ error: message, loading: false })
      return { success: false, error: message }
    }
  },

  logout: () => {
    get().setToken(null)
    set({
      isAuthenticated: false,
      user: null,
      token: null
    })
  },

  checkAuth: async () => {
    const token = get().token
    if (!token) {
      set({ isAuthenticated: false, user: null })
      return false
    }

    try {
      const response = await api.get('/users/me')
      set({
        isAuthenticated: true,
        user: response.data
      })
      return true
    } catch (error) {
      get().setToken(null)
      set({
        isAuthenticated: false,
        user: null,
        token: null
      })
      return false
    }
  }
}))
