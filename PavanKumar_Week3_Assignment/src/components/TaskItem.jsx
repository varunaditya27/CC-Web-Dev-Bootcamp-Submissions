export default function TaskItem({ task, onToggle, onDelete }) {
  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High':
        return 'bg-red-100 border-l-4 border-red-500'
      case 'Medium':
        return 'bg-yellow-100 border-l-4 border-yellow-500'
      case 'Low':
        return 'bg-green-100 border-l-4 border-green-500'
      default:
        return 'bg-gray-100 border-l-4 border-gray-500'
    }
  }

  const getCategoryEmoji = (category) => {
    const emojiMap = {
      'Work': '💼',
      'Personal': '🎯',
      'Health': '💪',
      'Learning': '📚',
      'Other': '📌'
    }
    return emojiMap[category] || '📌'
  }

  return (
    <div className={`p-4 rounded-lg shadow-md ${getPriorityColor(task.priority)} transition hover:shadow-lg`}>
      <div className="flex items-start justify-between gap-4">
        {/* Checkbox and Content */}
        <div className="flex items-start gap-3 flex-1">
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() => onToggle(task.id)}
            className="mt-1 w-5 h-5 text-indigo-600 rounded focus:ring-2 focus:ring-indigo-500 cursor-pointer"
          />
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-lg">{getCategoryEmoji(task.category)}</span>
              <h3
                className={`font-bold text-gray-800 ${
                  task.completed ? 'line-through text-gray-500' : ''
                }`}
              >
                {task.title}
              </h3>
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-block px-2 py-1 text-xs font-semibold bg-gray-200 text-gray-800 rounded">
                {task.category}
              </span>
              <span
                className={`inline-block px-2 py-1 text-xs font-bold rounded ${
                  task.priority === 'High'
                    ? 'bg-red-300 text-red-900'
                    : task.priority === 'Medium'
                    ? 'bg-yellow-300 text-yellow-900'
                    : 'bg-green-300 text-green-900'
                }`}
              >
                {task.priority}
              </span>
            </div>
          </div>
        </div>

        {/* Delete Button */}
        <button
          onClick={() => onDelete(task.id)}
          className="px-3 py-2 text-red-600 hover:bg-red-200 rounded-lg transition font-bold"
          title="Delete task"
        >
          🗑️
        </button>
      </div>
    </div>
  )
}
