function StatsPanel({ character }) {
  if (!character) {
    return (
      <div className="card animate-pulse">
        <div className="h-6 bg-gray-200 rounded w-1/2 mb-4"></div>
        <div className="space-y-4">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i}>
              <div className="h-4 bg-gray-200 rounded w-1/3 mb-2"></div>
              <div className="h-4 bg-gray-200 rounded-full"></div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  const getHealthColor = (value) => {
    if (value <= 20) return 'bg-red-500'
    if (value <= 50) return 'bg-yellow-500'
    return 'bg-green-500'
  }

  const getHappinessColor = (value) => {
    if (value <= 30) return 'bg-gray-500'
    if (value <= 60) return 'bg-blue-400'
    return 'bg-pink-500'
  }

  const getEnergyColor = (value) => {
    if (value <= 20) return 'bg-red-400'
    if (value <= 50) return 'bg-orange-400'
    return 'bg-life-primary'
  }

  const getReputationColor = (value) => {
    if (value <= 30) return 'bg-gray-400'
    if (value <= 60) return 'bg-blue-500'
    return 'bg-purple-500'
  }

  const formatMoney = (money) => {
    if (money >= 1000000) {
      return `¥${(money / 10000).toFixed(1)}万`
    }
    return `¥${money.toLocaleString('zh-CN', { maximumFractionDigits: 0 })}`
  }

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-800">人生属性</h2>
        <div className="flex items-center gap-2 bg-gradient-to-r from-life-primary to-life-secondary text-white px-4 py-2 rounded-full">
          <span className="text-lg">🎂</span>
          <span className="font-bold">{character.age}岁</span>
        </div>
      </div>

      <div className="space-y-5">
        <div className="animate-slide-up">
          <div className="flex justify-between items-center mb-2">
            <div className="flex items-center gap-2">
              <span className="text-lg">❤️</span>
              <span className="font-semibold text-gray-700">健康</span>
            </div>
            <span className={`font-bold ${character.health <= 20 ? 'text-red-600' : 'text-gray-700'}`}>
              {character.health}/100
            </span>
          </div>
          <div className="progress-bar-container">
            <div
              className={`progress-bar ${getHealthColor(character.health)}`}
              style={{ width: `${character.health}%` }}
            ></div>
          </div>
        </div>

        <div className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <div className="flex justify-between items-center mb-2">
            <div className="flex items-center gap-2">
              <span className="text-lg">😊</span>
              <span className="font-semibold text-gray-700">幸福</span>
            </div>
            <span className={`font-bold ${character.happiness <= 30 ? 'text-gray-500' : 'text-gray-700'}`}>
              {character.happiness}/100
            </span>
          </div>
          <div className="progress-bar-container">
            <div
              className={`progress-bar ${getHappinessColor(character.happiness)}`}
              style={{ width: `${character.happiness}%` }}
            ></div>
          </div>
        </div>

        <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <div className="flex justify-between items-center mb-2">
            <div className="flex items-center gap-2">
              <span className="text-lg">💰</span>
              <span className="font-semibold text-gray-700">财富</span>
            </div>
            <span className={`font-bold ${character.money >= 1000000 ? 'text-yellow-600' : 'text-gray-700'}`}>
              {formatMoney(character.money)}
            </span>
          </div>
          <div className="progress-bar-container">
            <div
              className="progress-bar bg-gradient-to-r from-yellow-400 to-yellow-600"
              style={{ width: `${Math.min(100, (character.money / 10000000) * 100)}%` }}
            ></div>
          </div>
          <p className="text-xs text-gray-400 mt-1">目标：¥1000万</p>
        </div>

        <div className="animate-slide-up" style={{ animationDelay: '0.3s' }}>
          <div className="flex justify-between items-center mb-2">
            <div className="flex items-center gap-2">
              <span className="text-lg">⚡</span>
              <span className="font-semibold text-gray-700">精力</span>
            </div>
            <span className={`font-bold ${character.energy <= 20 ? 'text-red-600' : 'text-gray-700'}`}>
              {character.energy}/100
            </span>
          </div>
          <div className="progress-bar-container">
            <div
              className={`progress-bar ${getEnergyColor(character.energy)}`}
              style={{ width: `${character.energy}%` }}
            ></div>
          </div>
        </div>

        <div className="animate-slide-up" style={{ animationDelay: '0.4s' }}>
          <div className="flex justify-between items-center mb-2">
            <div className="flex items-center gap-2">
              <span className="text-lg">⭐</span>
              <span className="font-semibold text-gray-700">声望</span>
            </div>
            <span className={`font-bold ${character.reputation <= 30 ? 'text-gray-500' : 'text-gray-700'}`}>
              {character.reputation}/100
            </span>
          </div>
          <div className="progress-bar-container">
            <div
              className={`progress-bar ${getReputationColor(character.reputation)}`}
              style={{ width: `${character.reputation}%` }}
            ></div>
          </div>
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-gray-100">
        <div className="text-center text-sm text-gray-500">
          <p>⏱️ 每10秒年龄增长1岁</p>
          <p className="mt-1">🎯 目标：达成人生结局</p>
        </div>
      </div>
    </div>
  )
}

export default StatsPanel
