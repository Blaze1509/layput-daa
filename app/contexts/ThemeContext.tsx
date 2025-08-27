'use client'
import React, { createContext, useContext, useState, useEffect } from 'react'

type ThemeContextType = {
  isLightMode: boolean
  toggleTheme: () => void
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

export const useTheme = () => {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isLightMode, setIsLightMode] = useState(() => {
    // Check immediately on initialization
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('light-mode')
      return stored ? JSON.parse(stored) : false
    }
    return false
  })

  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const toggleTheme = () => {
    const newMode = !isLightMode
    setIsLightMode(newMode)
    localStorage.setItem('light-mode', JSON.stringify(newMode))
    
    // Apply theme immediately
    if (newMode) {
      document.documentElement.classList.add('light')
    } else {
      document.documentElement.classList.remove('light')
    }
  }

  return (
    <ThemeContext.Provider value={{ isLightMode, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}
