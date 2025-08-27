import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from './components/Navbar'
import { ThemeProvider } from './contexts/ThemeContext'
import ThemeScript from './components/ThemeScript'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Blue Carbon Ecosystem',
  description: 'Advanced marine carbon management platform',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link 
          href="https://fonts.googleapis.com/css2?family=Pacifico&family=Dancing+Script:wght@400;500;600;700&family=Great+Vibes&display=swap" 
          rel="stylesheet" 
        />
        <ThemeScript />
      </head>
      <body className={`
        ${inter.className} min-h-screen
        bg-gradient-to-br from-dark-bg via-navy to-darker-bg
        light:bg-gradient-to-br light:from-gray-50 light:via-white light:to-gray-100
      `} suppressHydrationWarning>
        <ThemeProvider>
          <Navbar />
          <main>
            {children}
          </main>
        </ThemeProvider>
      </body>
    </html>
  )
}
