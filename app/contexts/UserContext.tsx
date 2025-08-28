'use client'
import React, { createContext, useContext, useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'

type UserContextType = {
  user: { name: string; email: string } | null
  setUser: (user: { name: string; email: string } | null) => void
  clearUser: () => void
}

const UserContext = createContext<UserContextType | undefined>(undefined)

export const useUser = () => {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error('useUser must be used within a UserProvider')
  }
  return context
}

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<{ name: string; email: string } | null>(null)
  const { data: session } = useSession()

  useEffect(() => {
    if (session?.user) {
      const userData = {
        name: session.user.name || '',
        email: session.user.email || ''
      }
      setUser(userData)
      localStorage.setItem('user', JSON.stringify(userData))
    } else {
      // Check localStorage for compatibility
      const storedUser = localStorage.getItem('user')
      if (storedUser) {
        try {
          setUser(JSON.parse(storedUser))
        } catch (error) {
          console.error('Failed to parse user from localStorage:', error)
          localStorage.removeItem('user')
        }
      }
    }
  }, [session])

  const clearUser = () => {
    setUser(null)
    localStorage.removeItem('user')
  }

  return (
    <UserContext.Provider value={{ user, setUser, clearUser }}>
      {children}
    </UserContext.Provider>
  )
}
