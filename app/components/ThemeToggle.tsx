'use client'
import { useTheme } from '../contexts/ThemeContext'
import { Sun, Moon } from 'lucide-react'
import { useState, useEffect } from 'react'

export default function ThemeToggle() {
  const { isLightMode, toggleTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  // Don't render until mounted to prevent hydration mismatch
  if (!mounted) {
    return (
      <div className="
        w-12 h-12 rounded-xl border-2 transition-all duration-300 shadow-lg
        border-electric-blue/30 bg-gradient-to-br from-slate-800/50 to-navy/50
        light:border-gray-300 light:bg-gradient-to-br light:from-white light:to-gray-50
      " />
    )
  }

  return (
    <button
      onClick={toggleTheme}
      className="
        relative w-12 h-12 rounded-xl border-2 transition-all duration-300 group shadow-lg hover:scale-110
        border-electric-blue/30 bg-gradient-to-br from-slate-800/50 to-navy/50 hover:border-electric-blue/60 hover:shadow-electric-blue/25
        light:border-gray-300 light:bg-gradient-to-br light:from-white light:to-gray-50 light:hover:border-gray-400 light:hover:shadow-gray-400/25
      "
      aria-label="Toggle theme"
    >
      {isLightMode ? (
        <Moon 
          size={20} 
          className="text-electric-blue group-hover:text-cyan-400 transition-colors duration-300 mx-auto light:text-gray-700 light:group-hover:text-gray-900" 
        />
      ) : (
        <Sun 
          size={20} 
          className="text-yellow-400 group-hover:text-yellow-300 transition-colors duration-300 mx-auto" 
        />
      )}
    </button>
  )
}
