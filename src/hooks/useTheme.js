import { useState, useEffect, useCallback } from 'react'
import { saveTheme, loadTheme } from '../utils'

export function useTheme() {
  const [isDark, setIsDark] = useState(() => loadTheme())

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [isDark])

  const toggleTheme = useCallback(() => {
    setIsDark(prev => {
      const newValue = !prev
      saveTheme(newValue)
      return newValue
    })
  }, [])

  return { isDark, toggleTheme }
}
