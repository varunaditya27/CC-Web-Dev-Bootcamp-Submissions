export default function ProgressStats({ tasks }) {
  const completed = tasks.filter(t => t.completed).length
  const total = tasks.length
  const pending = total - completed
  const progress = total === 0 ? 0 : Math.round((completed / total) * 100)

  const highPriority = tasks.filter(t => t.priority === 'High' && !t.completed).length
  const mediumPriority = tasks.filter(t => t.priority === 'Medium' && !t.completed).length
  const lowPriority = tasks.filter(t => t.priority === 'Low' && !t.completed).length

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h3 className="text-lg font-bold text-gray-800 mb-4">📊 Progress Stats</h3>

      {/* Overall Progress */}
      <div className="mb-6">
        <div className="flex justify-between mb-2">
          <span className="font-semibold text-gray-700">Overall Progress</span>
          <span className="font-bold text-indigo-600">{progress}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div
            className="bg-gradient-to-r from-indigo-500 to-purple-600 h-3 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="bg-blue-50 rounded-lg p-3 text-center">
          <p className="text-2xl font-bold text-blue-600">{completed}</p>
          <p className="text-xs text-gray-600 font-semibold">Completed</p>
        </div>
        <div className="bg-orange-50 rounded-lg p-3 text-center">
          <p className="text-2xl font-bold text-orange-600">{pending}</p>
          <p className="text-xs text-gray-600 font-semibold">Pending</p>
        </div>
        <div className="bg-purple-50 rounded-lg p-3 text-center">
          <p className="text-2xl font-bold text-purple-600">{total}</p>
          <p className="text-xs text-gray-600 font-semibold">Total</p>
        </div>
      </div>

      {/* Priority Stats */}
      <div className="border-t pt-4">
        <p className="font-semibold text-gray-700 mb-3">Priority Breakdown</p>
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 bg-red-500 rounded-full"></span>
              <span className="text-sm text-gray-700">High</span>
            </div>
            <span className="font-bold text-red-600">{highPriority}</span>
          </div>
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 bg-yellow-500 rounded-full"></span>
              <span className="text-sm text-gray-700">Medium</span>
            </div>
            <span className="font-bold text-yellow-600">{mediumPriority}</span>
          </div>
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 bg-green-500 rounded-full"></span>
              <span className="text-sm text-gray-700">Low</span>
            </div>
            <span className="font-bold text-green-600">{lowPriority}</span>
          </div>
        </div>
      </div>

      {/* Motivational Message */}
      <div className="mt-4 p-3 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg">
        <p className="text-xs text-gray-700 text-center">
          {pending === 0
            ? "🎉 All tasks done! Great job!"
            : pending <= 3
            ? `⚡ Almost there! ${pending} task${pending !== 1 ? 's' : ''} left.`
            : `💪 Keep going! You've got ${pending} tasks.`}
        </p>
      </div>
    </div>
  )
}
