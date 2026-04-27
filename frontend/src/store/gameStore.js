import { create } from 'zustand'
import { api } from '../services/api'

export const useGameStore = create((set, get) => ({
  character: null,
  currentEvent: null,
  history: [],
  loading: false,
  error: null,
  isGameOver: false,
  endingData: null,
  ageUpTimer: null,

  initializeGame: async () => {
    try {
      const [characterRes, historyRes] = await Promise.all([
        api.get('/character'),
        api.get('/history')
      ])
      
      const character = characterRes.data
      const history = historyRes.data
      
      set({
        character,
        history,
        isGameOver: character.is_game_over,
        currentEvent: null
      })

      if (character.is_game_over) {
        try {
          const endingRes = await api.get('/ending')
          set({ endingData: endingRes.data })
        } catch (e) {
          console.error('Failed to get ending:', e)
        }
      }
    } catch (error) {
      console.error('Failed to initialize game:', error)
    }
  },

  getCharacter: async () => {
    try {
      const response = await api.get('/character')
      set({ character: response.data })
      return response.data
    } catch (error) {
      throw error
    }
  },

  getRandomEvent: async () => {
    set({ loading: true, error: null })
    try {
      const response = await api.get('/events/random')
      set({ currentEvent: response.data, loading: false })
      return response.data
    } catch (error) {
      const message = error.response?.data?.detail || '获取事件失败'
      set({ error: message, loading: false })
      throw new Error(message)
    }
  },

  chooseOption: async (eventId, optionId) => {
    set({ loading: true, error: null })
    try {
      const response = await api.post(`/events/${eventId}/choose`, {
        option_id: optionId
      })
      
      const character = await get().getCharacter()
      const historyRes = await api.get('/history')
      
      set({
        character,
        history: historyRes.data,
        currentEvent: null,
        loading: false
      })

      if (character.is_game_over) {
        set({ isGameOver: true })
        const endingRes = await api.get('/ending')
        set({ endingData: endingRes.data })
      }

      return response.data
    } catch (error) {
      const message = error.response?.data?.detail || '选择失败'
      set({ error: message, loading: false })
      throw new Error(message)
    }
  },

  ageUp: async () => {
    try {
      const response = await api.post('/character/age-up')
      
      const character = await get().getCharacter()
      const historyRes = await api.get('/history')
      
      set({
        character,
        history: historyRes.data,
        loading: false
      })

      if (character.is_game_over) {
        set({ isGameOver: true })
        const endingRes = await api.get('/ending')
        set({ endingData: endingRes.data })
      }

      return response.data
    } catch (error) {
      console.error('Age up failed:', error)
    }
  },

  startAgeUpTimer: () => {
    const existingTimer = get().ageUpTimer
    if (existingTimer) {
      clearInterval(existingTimer)
    }

    const timer = setInterval(() => {
      const { isGameOver } = get()
      if (!isGameOver) {
        get().ageUp()
      }
    }, 10000)

    set({ ageUpTimer: timer })
  },

  stopAgeUpTimer: () => {
    const timer = get().ageUpTimer
    if (timer) {
      clearInterval(timer)
      set({ ageUpTimer: null })
    }
  },

  restartGame: async () => {
    set({ loading: true, error: null })
    try {
      const response = await api.post('/character/restart')
      
      set({
        character: response.data,
        currentEvent: null,
        history: [],
        isGameOver: false,
        endingData: null,
        loading: false
      })

      return response.data
    } catch (error) {
      const message = error.response?.data?.detail || '重启失败'
      set({ error: message, loading: false })
      throw new Error(message)
    }
  },

  getEnding: async () => {
    try {
      const response = await api.get('/ending')
      set({ endingData: response.data })
      return response.data
    } catch (error) {
      console.error('Failed to get ending:', error)
      throw error
    }
  },

  clearError: () => {
    set({ error: null })
  }
}))
