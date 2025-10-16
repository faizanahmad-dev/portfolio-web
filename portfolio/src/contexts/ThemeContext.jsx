// Theme Context for managing dark/light mode across the application
import React, { createContext, useContext, useState, useEffect } from 'react'

// Create context with undefined default value
const ThemeContext = createContext(undefined)

// Custom hook to use theme context
export const useTheme = () => {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider')
  }
  return context
}

// Theme Provider component
export const ThemeProvider = ({ children }) => {
  // Initialize theme from localStorage or system preference
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('portfolio-theme')
    return saved ? JSON.parse(saved) : window.matchMedia('(prefers-color-scheme: dark)').matches
  })

  // Update localStorage and HTML attribute when theme changes
  useEffect(() => {
    localStorage.setItem('portfolio-theme', JSON.stringify(isDark))
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light')
  }, [isDark])

  // Toggle between dark and light themes
  const toggleTheme = () => setIsDark(!isDark)

  // Context value containing theme state and toggle function
  const value = {
    isDark,
    toggleTheme,
    theme: isDark ? 'dark' : 'light'
  }

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  )
}