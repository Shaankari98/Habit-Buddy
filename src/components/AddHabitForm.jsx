import React, { useState } from 'react'

export default function AddHabitForm({ onAdd }) {
  const [title, setTitle] = useState('')

  const submit = (e) => {
    e.preventDefault()
    const trimmed = title.trim()
    if (!trimmed) return
    onAdd(trimmed)
    setTitle('')
  }

  return (
    <form className="add-form" onSubmit={submit}>
      <input
        value={title}
        onChange={e => setTitle(e.target.value)}
        placeholder="Add a habit (e.g. 'Read 20 pages')"
      />
      <button type="submit">Add</button>
    </form>
  )
}