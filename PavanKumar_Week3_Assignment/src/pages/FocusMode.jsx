import { useState, useEffect } from 'react'

export default function FocusMode({ tasks, toggleTask, deleteTask }) {
  const [currentTask, setCurrentTask] = useState(null)
  const pendingTasks = tasks.filter(task => !task.completed)

  // Get random task on mount and when tasks change
  useEffect(() => {
    if (pendingTasks.length > 0) {
      const randomTask = pendingTasks[Math.floor(Math.random() * pendingTasks.length)]
      setCurrentTask(randomTask)
    } else {
      setCurrentTask(null)
    }
  }, [tasks])

  const getNextTask = () => {
    if (pendingTasks.length > 0) {
      const randomTask = pendingTasks[Math.floor(Math.random() * pendingTasks.length)]
      setCurrentTask(randomTask)
    }
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High':
        return 'bg-red-100 border-red-400 text-red-800'
      case 'Medium':
        return 'bg-yellow-100 border-yellow-400 text-yellow-800'
      case 'Low':
        return 'bg-green-100 border-green-400 text-green-800'
      default:
        return 'bg-gray-100 border-gray-400 text-gray-800'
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

  if (!currentTask) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <div className="bg-white rounded-lg shadow-lg p-12">
          <div className="text-6xl mb-6">✨</div>
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            You're All Caught Up!
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Congratulations! All your pending tasks are completed. 🎉
          </p>
          <button
            onClick={() => window.location.href = '/'}
            className="px-8 py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition"
          >
            View All Tasks
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-16">
      <div className="text-center mb-8">
        <h2 className="text-4xl font-bold text-gray-800 mb-2">⚡ Focus Mode</h2>
        <p className="text-gray-600">One task at a time. You can do this!</p>
      </div>

      <div className="bg-white rounded-lg shadow-2xl p-8 mb-6">
        {/* Task Card */}
        <div className="mb-8">
          <div className={`border-4 rounded-lg p-6 mb-6 ${getPriorityColor(currentTask.priority)}`}>
            <div className="flex items-start justify-between mb-4">
              <span className="text-4xl">{getCategoryEmoji(currentTask.category)}</span>
              <span className={`px-4 py-2 rounded-full font-bold border-2 ${getPriorityColor(currentTask.priority)}`}>
                {currentTask.priority}
              </span>
            </div>
            <h3 className="text-2xl font-bold mb-2">{currentTask.title}</h3>
            <p className="text-sm opacity-75">
              Category: {currentTask.category}
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="bg-blue-50 rounded-lg p-4 text-center">
              <p className="text-3xl font-bold text-blue-600">{pendingTasks.length}</p>
              <p className="text-sm text-gray-600">Tasks Left</p>
            </div>
            <div className="bg-green-50 rounded-lg p-4 text-center">
              <p className="text-3xl font-bold text-green-600">{tasks.filter(t => t.completed).length}</p>
              <p className="text-sm text-gray-600">Completed</p>
            </div>
            <div className="bg-purple-50 rounded-lg p-4 text-center">
              <p className="text-3xl font-bold text-purple-600">
                {Math.round((tasks.filter(t => t.completed).length / (tasks.length || 1)) * 100)}%
              </p>
              <p className="text-sm text-gray-600">Progress</p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4">
            <button
              onClick={() => {
                toggleTask(currentTask.id)
                getNextTask()
              }}
              className="flex-1 px-6 py-3 bg-green-500 text-white rounded-lg font-bold hover:bg-green-600 transition text-lg"
            >
              ✓ Mark Complete
            </button>
            <button
              onClick={getNextTask}
              className="flex-1 px-6 py-3 bg-blue-500 text-white rounded-lg font-bold hover:bg-blue-600 transition text-lg"
            >
              → Skip Task
            </button>
            <button
              onClick={() => {
                deleteTask(currentTask.id)
                getNextTask()
              }}
              className="px-6 py-3 bg-red-500 text-white rounded-lg font-bold hover:bg-red-600 transition"
            >
              🗑️
            </button>
          </div>
        </div>

        {/* Motivation */}
        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg p-4 text-center">
          <p className="text-gray-700 font-semibold italic">
            "Focus on one task. One step at a time. You've got this! 💪"
          </p>
        </div>
      </div>

      {/* Queue Info */}
      {pendingTasks.length > 1 && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <h4 className="font-bold text-gray-800 mb-4">Up Next:</h4>
          <div className="space-y-2">
            {pendingTasks
              .filter(t => t.id !== currentTask.id)
              .slice(0, 3)
              .map(task => (
                <div
                  key={task.id}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                >
                  <span className="text-gray-700">{getCategoryEmoji(task.category)} {task.title}</span>
                  <span className={`text-xs font-bold px-2 py-1 rounded ${getPriorityColor(task.priority)}`}>
                    {task.priority}
                  </span>
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  )
}
