function HistoryPanel({ history }) {
  const getRecordIcon = (type) => {
    const icons = {
      choice: '🎯',
      time: '⏰',
      ending: '🏆',
      restart: '🔄'
    }
    return icons[type] || '📝'
  }

  const getRecordColor = (type) => {
    const colors = {
      choice: 'border-l-blue-500 bg-blue-50',
      time: 'border-l-yellow-500 bg-yellow-50',
      ending: 'border-l-purple-500 bg-purple-50',
      restart: 'border-l-green-500 bg-green-50'
    }
    return colors[type] || 'border-l-gray-500 bg-gray-50'
  }

  const formatMoney = (money) => {
    if (money >= 10000) {
      return `¥${(money / 10000).toFixed(1)}万`
    }
    return `¥${Math.round(money)}`
  }

  const formatTime = (dateStr) => {
    const date = new Date(dateStr)
    return date.toLocaleTimeString('zh-CN', { 
      hour: '2-digit', 
      minute: '2-digit' 
    })
  }

  if (!history || history.length === 0) {
    return (
      <div className="card">
        <h2 className="text-xl font-bold text-gray-800 mb-6">历史记录</h2>
        <div className="text-center py-12">
          <div className="text-6xl mb-4">📖</div>
          <p className="text-gray-500">暂无历史记录</p>
          <p className="text-sm text-gray-400 mt-2">开始你的人生旅程吧</p>
        </div>
      </div>
    )
  }

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-800">历史记录</h2>
        <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
          共 {history.length} 条
        </span>
      </div>

      <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2">
        {history.map((record, index) => (
          <div
            key={record.id}
            className={`p-4 rounded-lg border-l-4 ${getRecordColor(record.record_type)} transition-all duration-300 hover:shadow-md`}
            style={{ animationDelay: `${index * 0.05}s` }}
          >
            <div className="flex items-start gap-3">
              <span className="text-2xl">{getRecordIcon(record.record_type)}</span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="font-semibold text-gray-800 text-sm truncate">
                    {record.title}
                  </h4>
                  <span className="text-xs text-gray-400 whitespace-nowrap ml-2">
                    {formatTime(record.created_at)}
                  </span>
                </div>
                
                {record.description && (
                  <p className="text-xs text-gray-500 mb-2 line-clamp-2">
                    {record.description}
                  </p>
                )}

                <div className="flex flex-wrap gap-2 text-xs">
                  <span className="text-gray-500">
                    🎂 {record.age_at_event}岁
                  </span>
                  {record.health_before !== record.health_after && (
                    <span className={record.health_after > record.health_before ? 'text-green-600' : 'text-red-600'}>
                      ❤️ {record.health_after > record.health_before ? '+' : ''}{record.health_after - record.health_before}
                    </span>
                  )}
                  {record.happiness_before !== record.happiness_after && (
                    <span className={record.happiness_after > record.happiness_before ? 'text-green-600' : 'text-red-600'}>
                      😊 {record.happiness_after > record.happiness_before ? '+' : ''}{record.happiness_after - record.happiness_before}
                    </span>
                  )}
                  {Math.abs(record.money_after - record.money_before) >= 100 && (
                    <span className={record.money_after > record.money_before ? 'text-green-600' : 'text-red-600'}>
                      💰 {record.money_after > record.money_before ? '+' : ''}{formatMoney(record.money_after - record.money_before)}
                    </span>
                  )}
                  {record.energy_before !== record.energy_after && (
                    <span className={record.energy_after > record.energy_before ? 'text-green-600' : 'text-red-600'}>
                      ⚡ {record.energy_after > record.energy_before ? '+' : ''}{record.energy_after - record.energy_before}
                    </span>
                  )}
                  {record.reputation_before !== record.reputation_after && (
                    <span className={record.reputation_after > record.reputation_before ? 'text-green-600' : 'text-red-600'}>
                      ⭐ {record.reputation_after > record.reputation_before ? '+' : ''}{record.reputation_after - record.reputation_before}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default HistoryPanel
