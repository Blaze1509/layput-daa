'use client'
import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Menu, X, LogOut } from 'lucide-react'
import ThemeToggle from './ThemeToggle'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [user, setUser] = useState<{ name: string; email: string } | null>(null)
  const [showUserMenu, setShowUserMenu] = useState(false)
  const userMenuRef = useRef<HTMLDivElement>(null)
  const router = useRouter()

  useEffect(() => {
    const mockUser = localStorage.getItem('user')
    if (mockUser) {
      setUser(JSON.parse(mockUser))
    }
  }, [])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setShowUserMenu(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('user')
    setUser(null)
    setShowUserMenu(false)
    window.location.reload()
  }

  const handleLogoClick = () => {
    router.push('/')
  }

  const navItems = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Services', href: '/services' },
    { name: 'Research', href: '/research' },
    { name: 'Contact', href: '/contact' }
  ]

  return (
    <nav className="
      fixed top-0 w-full z-50 backdrop-blur-xl border-b transition-colors duration-150
      bg-dark-bg/90 border-electric-blue/10
      light:bg-white/90 light:border-gray-200
    " style={{
      backgroundColor: 'var(--nav-bg, rgba(10, 10, 15, 0.9))',
      borderColor: 'var(--nav-border, rgba(0, 217, 255, 0.1))'
    }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={handleLogoClick}>
            <div className="
              relative w-10 h-10 rounded-xl flex items-center justify-center shadow-2xl transition-all duration-150 hover:scale-110
              bg-gradient-to-br from-electric-blue to-neon-purple shadow-electric-blue/25 hover:shadow-electric-blue/50
              light:bg-gradient-to-br light:from-blue-500 light:to-purple-600 light:shadow-blue-500/25 light:hover:shadow-blue-500/50
            ">
              <span className="text-white font-bold text-lg">BC</span>
            </div>
            <span className="
              font-bold text-xl tracking-wide neon-rainbow-hover transition-colors duration-150
              text-electric-blue
              light:text-blue-600
            ">
              Blue Carbon
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="
                    px-3 py-2 rounded-lg text-sm font-medium transition-all duration-150 neon-rainbow-hover glow-border-hover
                    text-gray-300 hover:text-white
                    light:text-gray-600 light:hover:text-gray-900
                  "
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>

          {/* User Section with Theme Toggle */}
          <div className="hidden md:flex items-center space-x-4">
            <ThemeToggle />
            
            {user ? (
              <div className="relative" ref={userMenuRef}>
                <button
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="
                    w-12 h-12 rounded-full flex items-center justify-center shadow-2xl transition-all duration-150 hover:scale-110 border-2 ring-2
                    bg-gradient-to-br from-electric-blue via-blue-500 to-cyan-400 shadow-electric-blue/50 hover:shadow-electric-blue/80 border-electric-blue/30 hover:border-electric-blue/80 ring-blue-400/20 hover:ring-blue-400/50
                    light:bg-gradient-to-br light:from-blue-500 light:via-purple-500 light:to-indigo-600 light:shadow-blue-500/50 light:hover:shadow-blue-500/80 light:border-blue-400/30 light:hover:border-blue-400/80 light:ring-blue-300/20 light:hover:ring-blue-300/50
                  "
                >
                  <span className="text-white font-bold text-lg drop-shadow-lg">
                    {user.name.charAt(0).toUpperCase()}
                  </span>
                </button>

                {showUserMenu && (
                  <div className="
                    absolute right-0 mt-3 w-80 backdrop-blur-2xl rounded-3xl overflow-hidden z-50 border shadow-2xl ring-1 transition-all duration-150
                    bg-gradient-to-br from-slate-900/98 via-navy/98 to-deep-blue/98 border-electric-blue/30 shadow-electric-blue/20 ring-white/5
                    light:bg-gradient-to-br light:from-white/98 light:via-gray-50/98 light:to-blue-50/98 light:border-blue-200 light:shadow-blue-500/20 light:ring-gray-200/50
                  ">
                    {/* Animated Background Effect */}
                    <div className="
                      absolute inset-0 opacity-50
                      bg-gradient-to-br from-electric-blue/5 via-transparent to-neon-purple/5
                      light:bg-gradient-to-br light:from-blue-500/5 light:via-transparent light:to-purple-500/5
                    "></div>
                    
                    {/* Header Section */}
                    <div className="
                      relative px-6 py-5 border-b transition-colors duration-150
                      bg-gradient-to-r from-electric-blue/10 via-blue-500/5 to-neon-purple/10 border-electric-blue/20
                      light:bg-gradient-to-r light:from-blue-500/10 light:via-purple-500/5 light:to-indigo-500/10 light:border-blue-200
                    ">
                      <div className="flex items-center space-x-4">
                        <div className="relative">
                          <div className="
                            w-14 h-14 rounded-2xl flex items-center justify-center shadow-xl ring-2 transition-all duration-150
                            bg-gradient-to-br from-electric-blue via-blue-500 to-cyan-400 shadow-electric-blue/30 ring-white/10
                            light:bg-gradient-to-br light:from-blue-500 light:via-purple-500 light:to-indigo-600 light:shadow-blue-500/30 light:ring-blue-200/30
                          ">
                            <span className="text-white font-bold text-xl drop-shadow-lg">
                              {user.name.charAt(0).toUpperCase()}
                            </span>
                          </div>
                          <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-400 rounded-full border-2 border-slate-900 light:border-white shadow-lg"></div>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center space-x-2 mb-1">
                            <p className="
                              text-xs font-semibold uppercase tracking-widest
                              text-electric-blue
                              light:text-blue-600
                            ">Online</p>
                            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                          </div>
                          <p className="
                            font-bold text-xl truncate
                            text-white
                            light:text-gray-900
                          ">{user.name}</p>
                          <p className="
                            text-sm truncate
                            text-gray-400
                            light:text-gray-600
                          ">{user.email}</p>
                        </div>
                      </div>
                    </div>
                    
                    {/* Menu Options */}
                    <div className="py-3 space-y-1">
                      <button
                        onClick={handleLogout}
                        className="
                          flex items-center w-full px-6 py-4 text-sm transition-all duration-150 group relative overflow-hidden
                          text-gray-300 hover:text-white hover:bg-gradient-to-r hover:from-red-500/10 hover:via-red-600/5 hover:to-red-500/10
                          light:text-gray-600 light:hover:text-gray-900 light:hover:bg-gradient-to-r light:hover:from-red-500/5 light:hover:via-red-600/3 light:hover:to-red-500/5
                        "
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-red-500/5 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500"></div>
                        <div className="
                          w-10 h-10 rounded-xl flex items-center justify-center mr-4 group-hover:scale-110 transition-all duration-150 shadow-lg
                          bg-gradient-to-br from-red-500/20 to-red-600/20 group-hover:from-red-500/30 group-hover:to-red-600/30
                          light:bg-gradient-to-br light:from-red-400/20 light:to-red-500/20 light:group-hover:from-red-400/30 light:group-hover:to-red-500/30
                        ">
                          <LogOut size={18} className="text-red-400 group-hover:text-red-300 light:text-red-500 light:group-hover:text-red-600" />
                        </div>
                        <div className="flex-1">
                          <span className="font-semibold text-base">Sign out</span>
                          <p className="
                            text-xs transition-colors duration-150
                            text-gray-500 group-hover:text-gray-400
                            light:text-gray-500 light:group-hover:text-gray-600
                          ">End your session</p>
                        </div>
                      </button>
                    </div>
                    
                    {/* Animated Footer Glow */}
                    <div className="
                      h-1 bg-[length:200%_100%] animate-gradient opacity-70
                      bg-gradient-to-r from-electric-blue via-neon-purple via-electric-blue to-neon-purple
                      light:bg-gradient-to-r light:from-blue-500 light:via-purple-500 light:via-blue-500 light:to-purple-500
                    "></div>
                  </div>
                )}
              </div>
            ) : (
              <Link
                href="/signin"
                className="
                  px-6 py-2 rounded-xl font-medium transition-all duration-150 shadow-2xl hover:scale-105 border
                  bg-gradient-to-r from-electric-blue to-neon-purple text-white hover:from-neon-purple hover:to-neon-pink hover:shadow-electric-blue/50 border-electric-blue/20
                  light:bg-gradient-to-r light:from-blue-500 light:to-purple-600 light:text-white light:hover:from-purple-600 light:hover:to-blue-700 light:hover:shadow-blue-500/50 light:border-blue-300
                "
              >
                Sign In
              </Link>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-2">
            <ThemeToggle />
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="
                transition-colors duration-150
                text-gray-300 hover:text-electric-blue
                light:text-gray-600 light:hover:text-blue-600
              "
            >
              {isOpen ? (
                <X size={24} className="text-electric-blue light:text-blue-600" />
              ) : (
                <Menu size={24} className="text-electric-blue light:text-blue-600" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="
          md:hidden backdrop-blur-xl border-t transition-colors duration-150
          bg-dark-bg/95 border-electric-blue/10
          light:bg-white/95 light:border-gray-200
        ">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="
                  block px-3 py-2 rounded-lg text-base font-medium transition-all duration-150 glow-border-hover
                  text-gray-300 hover:text-electric-blue
                  light:text-gray-600 light:hover:text-blue-600
                "
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            {user && (
              <button
                onClick={handleLogout}
                className="
                  block px-3 py-2 rounded-lg text-base font-medium transition-all duration-150 w-full text-left
                  text-gray-300 hover:text-electric-blue
                  light:text-gray-600 light:hover:text-blue-600
                "
              >
                Sign out
              </button>
            )}
            {!user && (
              <Link
                href="/signin"
                className="
                  block px-3 py-2 rounded-lg text-base font-medium mx-3 mt-4 text-center transition-all duration-150
                  bg-gradient-to-r from-electric-blue to-neon-purple text-white hover:from-neon-purple hover:to-neon-pink
                  light:bg-gradient-to-r light:from-blue-500 light:to-purple-600 light:text-white light:hover:from-purple-600 light:hover:to-blue-700
                "
                onClick={() => setIsOpen(false)}
              >
                Sign In
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}
