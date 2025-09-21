import React from 'react'
import HabitItem from './HabitItem'

export default function HabitList({ habits, onToggleToday, onDelete }) {
  if (!habits.length) return <p className="empty">No habits yet — add one above.</p>
  return (
    <div className="habit-list">
      {habits.map(h => (
        <HabitItem
          key={h.id}
          habit={h}
          onToggle={() => onToggleToday(h.id)}
          onDelete={() => onDelete(h.id)}
        />
      ))}
    </div>
  )
}