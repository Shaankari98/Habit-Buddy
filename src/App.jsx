import React, { useEffect, useState } from 'react'
import AddHabitForm from './components/AddHabitForm'
import HabitList from './components/HabitList'

const STORAGE_KEY = 'habit-buddy:v1'

function todayISO() {
  const d = new Date()
  d.setHours(0,0,0,0)
  return d.toISOString().slice(0,10)
}

export default function App() {
  const [habits, setHabits] = useState([])

  // load
  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      try { setHabits(JSON.parse(raw)) } catch (e) { console.error('Could not parse saved habits', e) }
    }
  }, [])

  // save
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(habits))
  }, [habits])

  const addHabit = (title) => {
    const newHabit = {
      id: Date.now().toString(),
      title: title.trim(),
      completions: [], // array of 'YYYY-MM-DD'
      createdAt: new Date().toISOString()
    }
    setHabits(prev => [newHabit, ...prev])
  }

  const toggleToday = (id) => {
    setHabits(prev => prev.map(h => {
      if (h.id !== id) return h
      const today = todayISO()
      const has = h.completions.includes(today)
      const completions = has ? h.completions.filter(d => d !== today) : [...h.completions, today]
      return { ...h, completions }
    }))
  }

  const deleteHabit = (id) => {
    // small confirmation
    if (!confirm('Delete this habit?')) return
    setHabits(prev => prev.filter(h => h.id !== id))
  }

  return (
    <div className="app">
      <header>
        <h1>Habit Buddy</h1>
        <p className="subtitle">Mark daily progress & keep your streaks.</p>
      </header>

      <main>
        <AddHabitForm onAdd={addHabit} />
        <HabitList habits={habits} onToggleToday={toggleToday} onDelete={deleteHabit} />
      </main>

      <footer>
        <small>Local-only — saved in your browser.</small>
      </footer>
    </div>
  )
}