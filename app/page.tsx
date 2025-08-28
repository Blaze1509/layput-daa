'use client'
import { useEffect, useState } from 'react'
import { useUser } from './contexts/UserContext'
import { motion, AnimatePresence } from "framer-motion"
import dynamic from 'next/dynamic'
import Image from 'next/image'

// Dynamically import Chatbot to prevent SSR issues
const Chatbot = dynamic(() => import('./components/chatbot'), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center h-full">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-electric-blue"></div>
    </div>
  )
})

export default function Home() {
  const [mounted, setMounted] = useState(false)
  const [greeting, setGreeting] = useState('')
  const [isOpen, setIsOpen] = useState(false)
  const { user } = useUser()

  useEffect(() => {
    const getTimeBasedGreeting = () => {
      const hours = new Date().getHours()
      if (hours < 12) return 'Good Morning'
      if (hours < 17) return 'Good Afternoon'
      return 'Good Evening'
    }

    setGreeting(getTimeBasedGreeting())
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 transition-colors duration-300 bg-gradient-to-br from-dark-bg via-navy to-darker-bg light:bg-gradient-to-br light:from-gray-50 light:via-white light:to-blue-50">
        <div className="animate-pulse flex flex-col items-center space-y-4">
          <div className="h-16 sm:h-20 bg-gray-700 light:bg-gray-300 rounded w-64 sm:w-80"></div>
          <div className="h-6 sm:h-8 bg-gray-700 light:bg-gray-300 rounded w-48 sm:w-60"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-8 transition-colors duration-300 bg-gradient-to-br from-dark-bg via-navy to-darker-bg light:bg-gradient-to-br light:from-gray-50 light:via-white light:to-blue-50">
      
      {/* Main Content */}
      {user ? (
        <div className="text-center space-y-4 sm:space-y-6 max-w-4xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-4xl h-36 pt-4 sm:text-6xl md:text-7xl lg:text-8xl font-bold rainbow-text shimmer-effect leading-tight" 
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            <span style={{ fontFamily: '"Pacifico", "Dancing Script", "Great Vibes", cursive' }}>
              Welcome
            </span>{' '}
            <span className="capitalize break-words">
              {user.name}
            </span>!
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-medium transition-colors duration-300 text-electric-blue/80 light:text-blue-600/80 px-4"
          >
            {greeting}, ready to explore Blue Carbon?
          </motion.p>
        </div>
      ) : (
        <div className="text-center space-y-4 sm:space-y-6 max-w-4xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold transition-colors duration-300 text-white light:text-gray-800 leading-tight"
          >
            <span 
              className="h-36 block rainbow-text shimmer-effect"
              style={{ fontFamily: '"Pacifico", "Dancing Script", "Great Vibes", cursive' }}
            >
              Sign in
            </span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="text-base sm:text-lg md:text-xl transition-colors duration-300 text-gray-400 light:text-gray-600 px-4"
          >
            Join the Blue Carbon ecosystem
          </motion.p>
        </div>
      )}

      {/* Fixed Floating Chatbot */}
      <div className="fixed bottom-4 sm:bottom-8 md:bottom-12 right-4 sm:right-8 md:right-12 z-50">
        <AnimatePresence mode="wait">
          {isOpen && (
            <motion.div
              key="chatbot-modal"
              initial={{ opacity: 0, scale: 0.8, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 50 }}
              transition={{ 
                duration: 0.3, 
                type: "spring", 
                stiffness: 400, 
                damping: 25 
              }}
              className="absolute bottom-16 sm:bottom-20 right-0 w-80 sm:w-[380px] md:w-[400px] h-96 sm:h-[520px] md:h-[550px] rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-br from-slate-900/98 via-navy/98 to-deep-blue/98 light:bg-gradient-to-br light:from-white/98 light:via-gray-50/98 light:to-blue-50/98 border border-electric-blue/30 light:border-blue-200 shadow-electric-blue/20 light:shadow-blue-500/20 backdrop-blur-2xl"
            >
              <Chatbot />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Fixed Floating Button */}
        <motion.div
          className="relative w-12 h-12 sm:w-16 sm:h-16 rounded-full cursor-pointer shadow-2xl group overflow-hidden bg-gradient-to-br from-electric-blue via-blue-500 to-cyan-400 light:bg-gradient-to-br light:from-blue-500 light:via-purple-500 light:to-indigo-600 shadow-electric-blue/50 hover:shadow-electric-blue/80 light:shadow-blue-500/50 light:hover:shadow-blue-500/80 border-2 border-electric-blue/30 hover:border-electric-blue/60 light:border-blue-400/30 light:hover:border-blue-400/60 ring-2 ring-blue-400/20 hover:ring-blue-400/40 light:ring-blue-300/20 light:hover:ring-blue-300/40"
          onClick={() => setIsOpen(prev => !prev)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: "spring", stiffness: 400, damping: 17 }}
        >
          {/* Background glow effect */}
          <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br from-electric-blue/20 to-neon-purple/20 light:bg-gradient-to-br light:from-blue-500/20 light:to-purple-500/20"></div>
          
          {/* Icon Container - Fixed */}
          <div className="relative flex items-center justify-center w-full h-full z-10">
            <AnimatePresence mode="wait">
              {isOpen ? (
                <motion.div
                  key="close-icon"
                  initial={{ scale: 0, rotate: -90 }}
                  animate={{ scale: 1, rotate: 0 }}
                  exit={{ scale: 0, rotate: 90 }}
                  transition={{ duration: 0.2, type: "spring", stiffness: 600, damping: 30 }}
                  className="flex items-center justify-center"
                >
                  <span className="text-white font-bold text-xl sm:text-2xl drop-shadow-lg leading-none select-none">
                    ×
                  </span>
                </motion.div>
              ) : (
                <motion.div
                  key="bot-icon"
                  initial={{ scale: 0, rotate: 90 }}
                  animate={{ scale: 1, rotate: 0 }}
                  exit={{ scale: 0, rotate: -90 }}
                  transition={{ duration: 0.2, type: "spring", stiffness: 600, damping: 30 }}
                  className="flex items-center justify-center"
                >
                  <Image 
                    src="/bot.svg" 
                    alt="Blue Carbon Bot" 
                    width={24} 
                    height={24}
                    className="sm:w-8 sm:h-8 filter brightness-0 invert"
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Pulse animation when closed */}
          {!isOpen && (
            <motion.div
              className="absolute inset-0 rounded-full border-2 border-electric-blue/50 light:border-blue-400/50"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.7, 0, 0.7],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          )}

          {/* Notification badge when closed */}
          {!isOpen && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              className="absolute -top-1 -right-1 w-4 h-4 sm:w-5 sm:h-5 bg-red-500 rounded-full flex items-center justify-center text-xs font-bold text-white shadow-lg border-2 border-white light:border-gray-100"
            >
              <span className="text-xs">•</span>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  )
}
