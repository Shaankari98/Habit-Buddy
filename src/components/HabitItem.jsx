import React, { useMemo } from 'react'

// helper: ISO date for N days ago (0 = today)
function isoNDaysAgo(n) {
  const d = new Date()
  d.setHours(0,0,0,0)
  d.setDate(d.getDate() - n)
  return d.toISOString().slice(0,10)
}

function computeStreak(completions) {
  const set = new Set(completions)
  let streak = 0
  let offset = 0
  while (true) {
    const day = isoNDaysAgo(offset)
    if (set.has(day)) {
      streak++
      offset++
    } else break
  }
  return streak
}

function computeLongestStreak(completions) {
  const set = new Set(completions)
  if (!completions.length) return 0
  const dates = Array.from(set).sort()
  let longest = 0, current = 1
  for (let i = 1; i < dates.length; i++) {
    const prev = new Date(dates[i-1])
    const curr = new Date(dates[i])
    const diffDays = Math.round((curr - prev)/(1000*60*60*24))
    if (diffDays === 1) current++
    else {
      if (current > longest) longest = current
      current = 1
    }
  }
  if (current > longest) longest = current
  return longest
}

export default function HabitItem({ habit, onToggle, onDelete }) {
  const { title, completions } = habit
  const today = isoNDaysAgo(0)
  const doneToday = completions.includes(today)

  const streak = useMemo(() => computeStreak(completions), [completions])
  const longest = useMemo(() => computeLongestStreak(completions), [completions])

  // last 7 days: oldest -> newest (for small dot list)
  const last7 = Array.from({length:7}, (_,i)=> isoNDaysAgo(6-i)).map(d => completions.includes(d))
  const progress = Math.round((last7.filter(Boolean).length / 7) * 100)

  return (
    <div className="habit-item">
      <div className="left">
        <h3>{title}</h3>
        <div className="meta">
          <span>🔥 Streak: <strong>{streak}</strong></span>
          <span>🏆 Longest: <strong>{longest}</strong></span>
        </div>

        <div className="progress-bar" aria-hidden>
          <div className="fill" style={{width: `${progress}%`}}></div>
        </div>

        <div className="week-dots" aria-hidden>
          {last7.map((d,i) => <div key={i} className={`dot ${d ? 'on' : ''}`} title={isoNDaysAgo(6-i)} />)}
        </div>
      </div>

      <div className="right">
        <button className={`mark ${doneToday ? 'done' : ''}`} onClick={onToggle}>
          {doneToday ? '✔ Done today' : 'Mark done'}
        </button>
        <button className="delete" onClick={onDelete}>Delete</button>
      </div>
    </div>
  )
}