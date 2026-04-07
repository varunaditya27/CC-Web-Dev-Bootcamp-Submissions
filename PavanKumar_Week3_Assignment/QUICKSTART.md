# 🚀 Quick Start Guide

## Installation & Setup

```bash
# Navigate to the project directory
cd PavanKumar_Week3_Assignment

# Install dependencies
npm install

# Start development server
npm run dev
```

Then open `http://localhost:3000` in your browser.

## 📖 Usage Guide

### Dashboard (Main Page)
1. **Add Tasks**: Use the left panel to add new tasks with:
   - 📝 Task title
   - 🎯 Priority level (High/Medium/Low)
   - 🏷️ Category (Work/Personal/Health/Learning/Other)

2. **Manage Tasks**: 
   - ✅ Check off completed tasks
   - 🗑️ Delete unwanted tasks
   - 🔍 Filter by status or priority
   - 📌 Sort by recent, priority, or A-Z

3. **View Stats**: Right panel shows:
   - 📊 Overall progress percentage
   - 📈 Completed/Pending/Total count
   - 🎯 Priority breakdown

### Focus Mode (Smart Feature)
1. Click "Focus Mode ⚡" in navigation
2. Get a random pending task to work on
3. Actions:
   - ✓ Mark Complete (moves to next task)
   - → Skip Task (get another random task)
   - 🗑️ Delete (remove task and get next)
4. See upcoming tasks in the queue
5. Real-time progress tracking

## 🎨 Design Features

- **Color-coded priorities**: Red (High), Yellow (Medium), Green (Low)
- **Category emojis**: Quick visual identification
- **Responsive layout**: Works on mobile and desktop
- **Smooth animations**: Hover effects and transitions
- **Progress visualization**: Gradient progress bars

## 💾 Data Storage

- All tasks automatically saved to browser localStorage
- Data persists across sessions
- No server required - 100% client-side

## 🔧 Available Scripts

```bash
npm run dev       # Start dev server
npm run build     # Build for production
npm run preview   # Preview production build
```

## 📋 Requirements Checklist

✅ Add items with 2+ properties (title, priority, category)
✅ Display using components (.map() in TaskList)
✅ 3+ interactions (toggle, delete, filter, sort)
✅ Smart feature (Focus Mode + Progress Stats)
✅ 2 pages (Dashboard + Focus Mode with React Router)
✅ useState, props, useEffect, localStorage
✅ Tailwind CSS styling
✅ Responsive design

## 🐛 Troubleshooting

**Port 3000 already in use?**
Change the port in `vite.config.js`:
```javascript
server: {
  port: 3001  // or another port
}
```

**Tasks not saving?**
Check browser localStorage in DevTools (F12) → Application tab

**Build failing?**
```bash
rm -rf node_modules package-lock.json
npm install
npm run build
```

---

Happy tracking! 📝✨
