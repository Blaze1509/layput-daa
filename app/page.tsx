'use client'
import { useEffect, useState } from 'react'

export default function Home() {
  const [user, setUser] = useState<{ name: string; email: string } | null>(null)

  useEffect(() => {
    const mockUser = localStorage.getItem('user')
    if (mockUser) {
      setUser(JSON.parse(mockUser))
    }
  }, [])

  return (
    <div className="
      min-h-screen flex items-center justify-center transition-colors duration-300
      bg-gradient-to-br from-dark-bg via-navy to-darker-bg
      light:bg-gradient-to-br light:from-gray-50 light:via-white light:to-blue-50
    ">
      {user && (
        <div className="text-center">
          <h1 
            className="text-6xl h-36 pt-4 md:text-8xl font-bold rainbow-text shimmer-effect" 
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            <span style={{ fontFamily: '"Pacifico", "Dancing Script", "Great Vibes", cursive' }}>
              Welcome
            </span>{' '}
            {user.name}!
          </h1>
        </div>
      )}
      
      {!user && (
        <div className="text-center">
          <h1 className="
            text-6xl md:text-8xl font-bold transition-colors duration-300
            text-white
            light:text-gray-800
          ">
            <span 
              className="h-36 block rainbow-text shimmer-effect"
              style={{ fontFamily: '"Pacifico", "Dancing Script", "Great Vibes", cursive' }}
            >
              Sign in
            </span>
          </h1>
        </div>
      )}
    </div>
  )
}
