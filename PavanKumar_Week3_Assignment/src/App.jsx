import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Dashboard from './pages/Dashboard'
import FocusMode from './pages/FocusMode'

export default function App() {
  const [tasks, setTasks] = useState([])

  // Load tasks from localStorage on mount
  useEffect(() => {
    const savedTasks = localStorage.getItem('tasks')
    if (savedTasks) {
      try {
        setTasks(JSON.parse(savedTasks))
      } catch (error) {
        console.error('Error loading tasks:', error)
      }
    }
  }, [])

  // Save tasks to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks))
  }, [tasks])

  // Add new task
  const addTask = (title, priority, category) => {
    const newTask = {
      id: Date.now(),
      title,
      priority,
      category,
      completed: false,
      createdAt: new Date().toISOString()
    }
    setTasks([newTask, ...tasks])
  }

  // Toggle task completion
  const toggleTask = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ))
  }

  // Delete task
  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id))
  }

  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        {/* Navigation */}
        <nav className="bg-white shadow-lg">
          <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-2xl">📝</span>
              <h1 className="text-2xl font-bold text-indigo-600">Productivity Tracker</h1>
            </div>
            <div className="flex gap -6">
              <Link
                to="/"
                className="px-4 py-2 rounded-lg font-semibold text-gray-700 hover:bg-gray-100 transition"
              >
                Dashboard
              </Link>
              <Link
                to="/focus"
                className="px-4 py-2 rounded-lg font-semibold text-gray-700 hover:bg-gray-100 transition"
              >
                Focus Mode ⚡
              </Link>
            </div>
          </div>
        </nav>

        {/* Routes */}
        <Routes>
          <Route
            path="/"
            element={
              <Dashboard
                tasks={tasks}
                addTask={addTask}
                toggleTask={toggleTask}
                deleteTask={deleteTask}
              />
            }
          />
          <Route
            path="/focus"
            element={
              <FocusMode
                tasks={tasks}
                toggleTask={toggleTask}
                deleteTask={deleteTask}
              />
            }
          />
        </Routes>
      </div>
    </Router>
  )
}
