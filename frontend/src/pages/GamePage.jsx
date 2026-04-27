import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'
import { useGameStore } from '../store/gameStore'
import StatsPanel from '../components/StatsPanel'
import EventCard from '../components/EventCard'
import HistoryPanel from '../components/HistoryPanel'

function GamePage() {
  const navigate = useNavigate()
  const { user, logout } = useAuthStore()
  const {
    character,
    currentEvent,
    history,
    loading,
    isGameOver,
    initializeGame,
    getRandomEvent,
    chooseOption,
    startAgeUpTimer,
    stopAgeUpTimer
  } = useGameStore()

  useEffect(() => {
    const init = async () => {
      await initializeGame()
    }
    init()

    return () => {
      stopAgeUpTimer()
    }
  }, [initializeGame, stopAgeUpTimer])

  useEffect(() => {
    if (isGameOver) {
      navigate('/ending')
    }
  }, [isGameOver, navigate])

  useEffect(() => {
    if (character && !isGameOver) {
      startAgeUpTimer()
    }
    return () => {
      stopAgeUpTimer()
    }
  }, [character, isGameOver, startAgeUpTimer, stopAgeUpTimer])

  const handleGetEvent = async () => {
    try {
      await getRandomEvent()
    } catch (error) {
      console.error('Failed to get event:', error)
    }
  }

  const handleChooseOption = async (eventId, optionId) => {
    try {
      await chooseOption(eventId, optionId)
    } catch (error) {
      console.error('Failed to choose option:', error)
    }
  }

  const handleLogout = () => {
    stopAgeUpTimer()
    logout()
    navigate('/login')
  }

  return (
    <div className="min-h-screen p-4 lg:p-6">
      <nav className="glass-effect rounded-2xl px-6 py-4 mb-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-gradient-to-br from-life-primary to-life-secondary rounded-full flex items-center justify-center">
            <span className="text-white text-xl">🎮</span>
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-800">人生模拟器</h1>
            <p className="text-sm text-gray-500">体验不一样的人生</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-lg">
            <span className="text-lg">👤</span>
            <span className="font-semibold text-gray-700">{user?.username}</span>
          </div>
          
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          >
            <span>🚪</span>
            <span className="hidden sm:inline">退出</span>
          </button>
        </div>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-3">
          <StatsPanel character={character} />
        </div>

        <div className="lg:col-span-6">
          <div className="card mb-6">
            <div className="text-center">
              {!currentEvent ? (
                <div className="py-12">
                  <div className="text-6xl mb-4 animate-pulse">🎲</div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">
                    准备好迎接新的挑战了吗？
                  </h3>
                  <p className="text-gray-500 mb-6">
                    点击下方按钮，触发随机人生事件
                  </p>
                  <button
                    onClick={handleGetEvent}
                    disabled={loading}
                    className="btn-primary text-lg px-8 py-4"
                  >
                    {loading ? (
                      <>
                        <svg className="animate-spin h-5 w-5 inline mr-2" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        等待中...
                      </>
                    ) : (
                      <>🎯 触发随机事件</>
                    )}
                  </button>
                </div>
              ) : (
                <EventCard
                  event={currentEvent}
                  onChoose={handleChooseOption}
                  loading={loading}
                />
              )}
            </div>
          </div>

          <div className="card">
            <div className="flex items-center justify-center gap-4 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <span className="text-lg">⏱️</span>
                <span>每10秒年龄增长1岁</span>
              </div>
              <div className="w-px h-4 bg-gray-300"></div>
              <div className="flex items-center gap-2">
                <span className="text-lg">🎯</span>
                <span>做出选择改变人生</span>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-3">
          <HistoryPanel history={history} />
        </div>
      </div>
    </div>
  )
}

export default GamePage
