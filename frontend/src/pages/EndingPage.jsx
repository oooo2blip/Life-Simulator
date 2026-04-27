import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useGameStore } from '../store/gameStore'
import { useAuthStore } from '../store/authStore'

function EndingPage() {
  const navigate = useNavigate()
  const { user, logout } = useAuthStore()
  const {
    character,
    endingData,
    history,
    loading,
    getEnding,
    restartGame,
    stopAgeUpTimer
  } = useGameStore()

  const [showConfetti, setShowConfetti] = useState(true)

  useEffect(() => {
    stopAgeUpTimer()
    
    const fetchEnding = async () => {
      if (!endingData) {
        try {
          await getEnding()
        } catch (error) {
          console.error('Failed to get ending:', error)
        }
      }
    }
    fetchEnding()
  }, [endingData, getEnding, stopAgeUpTimer])

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowConfetti(false)
    }, 3000)
    return () => clearTimeout(timer)
  }, [])

  const getEndingIcon = (type) => {
    const icons = {
      overwork: '💀',
      rich: '👑',
      peaceful: '☮️',
      ordinary: '🌟'
    }
    return icons[type] || '🏆'
  }

  const getEndingGradient = (type) => {
    const gradients = {
      overwork: 'from-gray-700 to-gray-900',
      rich: 'from-yellow-400 to-orange-500',
      peaceful: 'from-green-400 to-teal-500',
      ordinary: 'from-blue-400 to-purple-500'
    }
    return gradients[type] || 'from-life-primary to-life-secondary'
  }

  const getEndingMessage = (type) => {
    const messages = {
      overwork: '工作虽重要，但健康才是最大的财富。',
      rich: '恭喜你达成了人生的财务自由！',
      peaceful: '内心的平静是最珍贵的礼物。',
      ordinary: '平凡的人生也可以很精彩。'
    }
    return messages[type] || '你的人生是独一无二的。'
  }

  const formatMoney = (money) => {
    if (money >= 10000000) {
      return `¥${(money / 10000).toFixed(0)}万`
    }
    if (money >= 10000) {
      return `¥${(money / 10000).toFixed(1)}万`
    }
    return `¥${Math.round(money)}`
  }

  const handleRestart = async () => {
    try {
      await restartGame()
      navigate('/game')
    } catch (error) {
      console.error('Failed to restart:', error)
    }
  }

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  if (loading || !endingData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4 animate-pulse">🎬</div>
          <h2 className="text-2xl font-bold text-white mb-2">人生落幕</h2>
          <p className="text-white/80">正在计算你的人生结局...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen p-4 lg:p-6">
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-50">
          {[...Array(30)].map((_, i) => (
            <div
              key={i}
              className="absolute text-2xl animate-bounce"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${2 + Math.random() * 2}s`
              }}
            >
              {['🎉', '🎊', '✨', '🌟', '💫'][Math.floor(Math.random() * 5)]}
            </div>
          ))}
        </div>
      )}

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

      <div className="max-w-4xl mx-auto">
        <div className={`bg-gradient-to-br ${getEndingGradient(endingData.ending_type)} rounded-3xl p-8 lg:p-12 text-white mb-8 animate-fade-in`}>
          <div className="text-center">
            <div className="text-8xl mb-6 animate-bounce">
              {getEndingIcon(endingData.ending_type)}
            </div>
            
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">
              {endingData.title}
            </h2>
            
            <p className="text-xl text-white/90 mb-6 max-w-2xl mx-auto leading-relaxed">
              {endingData.description}
            </p>
            
            <p className="text-lg text-white/80 italic">
              "{getEndingMessage(endingData.ending_type)}"
            </p>
          </div>
        </div>

        <div className="card mb-8">
          <h3 className="text-xl font-bold text-gray-800 mb-6 text-center">
            📊 人生统计
          </h3>
          
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-4 text-center">
              <div className="text-3xl mb-2">🎂</div>
              <div className="text-2xl font-bold text-gray-800">{endingData.final_age}</div>
              <div className="text-sm text-gray-500">最终年龄</div>
            </div>
            
            <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-xl p-4 text-center">
              <div className="text-3xl mb-2">❤️</div>
              <div className="text-2xl font-bold text-gray-800">{endingData.final_health}</div>
              <div className="text-sm text-gray-500">健康值</div>
            </div>
            
            <div className="bg-gradient-to-br from-pink-50 to-pink-100 rounded-xl p-4 text-center">
              <div className="text-3xl mb-2">😊</div>
              <div className="text-2xl font-bold text-gray-800">{endingData.final_happiness}</div>
              <div className="text-sm text-gray-500">幸福值</div>
            </div>
            
            <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-xl p-4 text-center">
              <div className="text-3xl mb-2">💰</div>
              <div className="text-2xl font-bold text-gray-800">{formatMoney(endingData.final_money)}</div>
              <div className="text-sm text-gray-500">最终财富</div>
            </div>
            
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-4 text-center">
              <div className="text-3xl mb-2">⚡</div>
              <div className="text-2xl font-bold text-gray-800">{endingData.final_energy}</div>
              <div className="text-sm text-gray-500">精力值</div>
            </div>
            
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-4 text-center">
              <div className="text-3xl mb-2">⭐</div>
              <div className="text-2xl font-bold text-gray-800">{endingData.final_reputation}</div>
              <div className="text-sm text-gray-500">声望值</div>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-gray-100 text-center">
            <div className="inline-flex items-center gap-2 bg-gray-100 px-6 py-3 rounded-full">
              <span className="text-xl">📝</span>
              <span className="font-semibold text-gray-700">
                共经历了 <span className="text-life-primary font-bold">{endingData.total_events}</span> 个人生事件
              </span>
            </div>
          </div>
        </div>

        <div className="card">
          <h3 className="text-xl font-bold text-gray-800 mb-6 text-center">
            🔄 下一步？
          </h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button
              onClick={handleRestart}
              disabled={loading}
              className="btn-primary text-lg py-5 flex items-center justify-center gap-3"
            >
              <span className="text-2xl">🔄</span>
              <div className="text-left">
                <div className="font-bold">重启人生</div>
                <div className="text-sm opacity-80">开始全新的人生旅程</div>
              </div>
            </button>
            
            <button
              onClick={handleLogout}
              className="btn-secondary text-lg py-5 flex items-center justify-center gap-3"
            >
              <span className="text-2xl">👋</span>
              <div className="text-left">
                <div className="font-bold">退出登录</div>
                <div className="text-sm opacity-80">下次继续你的故事</div>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EndingPage
