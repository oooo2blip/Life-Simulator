function EventCard({ event, onChoose, loading }) {
  if (!event) {
    return null
  }

  const getEventIcon = (type) => {
    const icons = {
      work: '💼',
      health: '🏥',
      money: '💰',
      social: '👥',
      growth: '📚',
      random: '🎲'
    }
    return icons[type] || '🎯'
  }

  const getEventColor = (type) => {
    const colors = {
      work: 'from-blue-500 to-blue-600',
      health: 'from-red-500 to-red-600',
      money: 'from-yellow-500 to-yellow-600',
      social: 'from-purple-500 to-purple-600',
      growth: 'from-green-500 to-green-600',
      random: 'from-gray-500 to-gray-600'
    }
    return colors[type] || 'from-life-primary to-life-secondary'
  }

  const formatChange = (value, type) => {
    if (value === 0) return null
    
    const prefix = value > 0 ? '+' : ''
    const formattedValue = type === 'money' 
      ? `${prefix}¥${Math.abs(value).toLocaleString()}`
      : `${prefix}${value}`
    
    const color = value > 0 ? 'text-green-600' : 'text-red-600'
    
    return (
      <span className={`font-semibold ${color}`}>
        {formattedValue}
      </span>
    )
  }

  return (
    <div className="card animate-fade-in">
      <div className={`bg-gradient-to-r ${getEventColor(event.event_type)} text-white rounded-xl p-6 mb-6`}>
        <div className="flex items-center gap-3 mb-3">
          <span className="text-4xl">{getEventIcon(event.event_type)}</span>
          <div>
            <span className="text-sm opacity-80 uppercase tracking-wider">
              {event.event_type === 'work' ? '工作' : 
               event.event_type === 'health' ? '健康' :
               event.event_type === 'money' ? '财富' :
               event.event_type === 'social' ? '社交' :
               event.event_type === 'growth' ? '成长' : '事件'}
            </span>
            <h3 className="text-2xl font-bold">{event.title}</h3>
          </div>
        </div>
        <p className="text-lg opacity-90 leading-relaxed">
          {event.description}
        </p>
      </div>

      <div className="space-y-3">
        <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">
          请做出选择
        </h4>
        
        {event.options.map((option, index) => (
          <button
            key={option.id}
            onClick={() => onChoose(event.id, option.id)}
            disabled={loading}
            className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-300 transform hover:scale-[1.02] ${
              loading
                ? 'bg-gray-100 border-gray-200 opacity-50 cursor-not-allowed'
                : 'bg-white border-gray-200 hover:border-life-primary hover:shadow-lg'
            }`}
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <p className="font-semibold text-gray-800 mb-2">
                  {option.option_text}
                </p>
                {option.outcome_description && (
                  <p className="text-sm text-gray-500">
                    {option.outcome_description}
                  </p>
                )}
              </div>
              <div className="ml-4 text-right space-y-1">
                {formatChange(option.health_change, 'health') && (
                  <div className="text-xs">
                    ❤️ {formatChange(option.health_change, 'health')}
                  </div>
                )}
                {formatChange(option.happiness_change, 'happiness') && (
                  <div className="text-xs">
                    😊 {formatChange(option.happiness_change, 'happiness')}
                  </div>
                )}
                {formatChange(option.money_change, 'money') && (
                  <div className="text-xs">
                    💰 {formatChange(option.money_change, 'money')}
                  </div>
                )}
                {formatChange(option.energy_change, 'energy') && (
                  <div className="text-xs">
                    ⚡ {formatChange(option.energy_change, 'energy')}
                  </div>
                )}
                {formatChange(option.reputation_change, 'reputation') && (
                  <div className="text-xs">
                    ⭐ {formatChange(option.reputation_change, 'reputation')}
                  </div>
                )}
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}

export default EventCard
