import { useEffect, useState } from 'react'

// ThemeToggle component
// - Owns theme state (light | dark)
// - Persists selection to localStorage
// - Applies the theme class to document.body so CSS variables switch globally
// - Exposes a single button to toggle theme
export default function ThemeToggle() {
  // Load persisted theme, default to 'light'
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light')

  // When the theme changes, persist it and update document.body class
  useEffect(() => {
    try {
      localStorage.setItem('theme', theme)
    } catch (e) {
      // ignore localStorage errors in restricted environments
    }
    document.body.classList.remove('light', 'dark')
    document.body.classList.add(theme)
  }, [theme])

  // Toggle helper
  const toggleTheme = () => setTheme((t) => (t === 'light' ? 'dark' : 'light'))

  return (
    // Button shows moon in light mode and sun in dark mode. Keep the UI minimal.
    <button aria-label="Toggle theme" onClick={toggleTheme} style={{padding: '8px 12px', borderRadius: 6}}>
      {theme === 'light' ? '🌙' : '☀️'}
    </button>
  )
}
