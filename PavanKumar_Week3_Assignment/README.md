# 📝 Productivity Tracker

A smart task management app built with React, featuring intelligent task organization, focus mode, and progress tracking.

## ✨ Features

### Core Functionality
- ✅ **Add Tasks** with title, priority (High/Medium/Low), and category (Work/Personal/Health/Learning/Other)
- ✅ **Display Tasks** using React components with `.map()` rendering
- ✅ **Multiple Interactions** (toggle completion, delete tasks, filter, sort)

### Smart Features
- 🎯 **Focus Mode** - Pick a random pending task to focus on, eliminates distractions
- 📊 **Progress Stats** - Track completion percentage, pending tasks, and priority breakdown
- 💾 **localStorage Persistence** - All tasks saved automatically and restored on page reload

### Additional Features
- 🔍 **Filter Tasks** - By status (All/Pending/Completed) or priority (High/Medium/Low)
- 📌 **Sort Tasks** - By Most Recent, Priority, or A-Z
- 🎨 **Beautiful UI** - Built with Tailwind CSS for a modern, responsive design

## 🛠️ Tech Stack

- **React 18** - UI development
- **React Router v6** - Page routing (2 pages: Dashboard & Focus Mode)
- **Tailwind CSS** - Styling and responsive design
- **Vite** - Fast build tool and dev server
- **localStorage API** - Data persistence

## 📂 Project Structure

```
src/
├── components/
│   ├── TaskInput.jsx      # Add new task form
│   ├── TaskList.jsx       # Display tasks with .map()
│   ├── TaskItem.jsx       # Individual task component
│   └── ProgressStats.jsx  # Progress visualization
├── pages/
│   ├── Dashboard.jsx      # Main dashboard page
│   └── FocusMode.jsx      # Focus mode (smart feature)
├── App.jsx                # Main app with routing
├── main.jsx               # Entry point
└── index.css              # Global styles

```

## 🚀 How to Run

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start development server**
   ```bash
   npm run dev
   ```

3. **Build for production**
   ```bash
   npm run build
   ```

## 📱 How to Use

### Dashboard Page
1. Add tasks using the form on the left with title, priority, and category
2. View all tasks on the right with color-coded priorities
3. Use **Filter** to show only specific tasks
4. Use **Sort** to organize tasks differently
5. Toggle task completion with the checkbox
6. Delete tasks with the trash icon
7. Track progress with the stats panel

### Focus Mode Page
1. Get one random pending task to focus on
2. See task queue (next 3 tasks)
3. Mark as complete or skip to next task
4. View real-time progress stats
5. Stay motivated with progress tracking

## 🎯 Requirements Met

✅ Add items with 2+ properties (title + priority + category)  
✅ Display using components (.map())  
✅ At least 3 interactions (toggle, delete, filter, sort)  
✅ One smart feature (Focus Mode + Progress Stats)  
✅ 2 pages using routing (Dashboard + Focus Mode)  
✅ Use useState, props, and useEffect (localStorage)  
✅ Responsive UI with Tailwind CSS  

## 🎨 Design Highlights

- **Gradient backgrounds** for visual appeal
- **Color-coded priorities** (Red: High, Yellow: Medium, Green: Low)
- **Category emojis** for quick identification
- **Responsive layout** that works on mobile and desktop
- **Smooth transitions** and hover effects
- **Progress visualization** with gradient bars

## 💾 Data Structure

Each task object contains:
```javascript
{
  id: timestamp,
  title: "Task title",
  priority: "High" | "Medium" | "Low",
  category: "Work" | "Personal" | "Health" | "Learning" | "Other",
  completed: false,
  createdAt: ISO8601 timestamp
}
```

## 📝 Notes

- Tasks are saved to browser's localStorage
- No backend required - fully client-side
- Data persists across browser sessions
- Clearing browser data will reset all tasks

---

Built with ❤️ for the CC Web Dev Bootcamp
