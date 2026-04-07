import { useState } from 'react'
import TaskInput from '../components/TaskInput'
import TaskList from '../components/TaskList'
import ProgressStats from '../components/ProgressStats'

export default function Dashboard({ tasks, addTask, toggleTask, deleteTask }) {
  const [filterBy, setFilterBy] = useState('all')
  const [sortBy, setSortBy] = useState('recent')

  // Filter tasks
  const filteredTasks = tasks.filter(task => {
    if (filterBy === 'completed') return task.completed
    if (filterBy === 'pending') return !task.completed
    if (filterBy === 'high') return task.priority === 'High'
    if (filterBy === 'medium') return task.priority === 'Medium'
    if (filterBy === 'low') return task.priority === 'Low'
    return true
  })

  // Sort tasks
  const sortedTasks = [...filteredTasks].sort((a, b) => {
    if (sortBy === 'recent') {
      return new Date(b.createdAt) - new Date(a.createdAt)
    }
    if (sortBy === 'priority') {
      const priorityOrder = { High: 0, Medium: 1, Low: 2 }
      return priorityOrder[a.priority] - priorityOrder[b.priority]
    }
    if (sortBy === 'alphabetical') {
      return a.title.localeCompare(b.title)
    }
    return 0
  })

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Input and Stats */}
        <div className="lg:col-span-1">
          <TaskInput onAddTask={addTask} />
          <div className="mt-6">
            <ProgressStats tasks={tasks} />
          </div>
        </div>

        {/* Right Column - Tasks Display */}
        <div className="lg:col-span-2">
          {/* Filter and Sort Controls */}
          <div className="bg-white rounded-lg shadow-md p-4 mb-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Filter By:
                </label>
                <select
                  value={filterBy}
                  onChange={(e) => setFilterBy(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="all">All Tasks</option>
                  <option value="pending">Pending</option>
                  <option value="completed">Completed</option>
                  <option value="high">High Priority</option>
                  <option value="medium">Medium Priority</option>
                  <option value="low">Low Priority</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Sort By:
                </label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="recent">Most Recent</option>
                  <option value="priority">By Priority</option>
                  <option value="alphabetical">A-Z</option>
                </select>
              </div>
            </div>
          </div>

          {/* Tasks List */}
          <TaskList
            tasks={sortedTasks}
            onToggle={toggleTask}
            onDelete={deleteTask}
          />

          {sortedTasks.length === 0 && (
            <div className="text-center py-12 bg-white rounded-lg shadow-md">
              <div className="text-4xl mb-4">🎉</div>
              <p className="text-gray-600 text-lg font-semibold">
                {tasks.length === 0
                  ? "No tasks yet! Add one to get started."
                  : "No tasks match your filters."}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
