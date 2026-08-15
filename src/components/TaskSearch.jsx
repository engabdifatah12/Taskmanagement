import { useEffect, useState } from 'react'

// TaskSearch component
// - Manages local search input state and notifies the parent via `onSearch` prop
// - Keeps the input controlled and updates results instantly while typing
// - This component does not perform filtering itself; it only emits the query.
export default function TaskSearch({ onSearch }) {
  const [query, setQuery] = useState('')

  // Notify parent whenever query changes. Parent (App) will pass `search` down to lists.
  useEffect(() => {
    if (typeof onSearch === 'function') onSearch(query)
  }, [query, onSearch])

  return (
    <input
      aria-label="Search tasks"
      placeholder="Search tasks"
      value={query}
      onChange={(e) => setQuery(e.target.value)}
      style={{padding: '8px 12px', borderRadius: 6, border: '1px solid var(--muted)', minWidth: 200}}
    />
  )
}
