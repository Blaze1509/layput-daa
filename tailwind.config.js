/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './contexts/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'selector',
  theme: {
    extend: {
      colors: {
        'dark-bg': '#0a0a0f',
        'darker-bg': '#05050a',
        'navy': '#0f0f1e',
        'deep-blue': '#1a1a2e',
        'electric-blue': '#00d9ff',
        'neon-purple': '#8b5cf6',
        'neon-pink': '#ec4899',
        'neon-green': '#10b981',
        'neon-yellow': '#f59e0b',
      },
      animation: {
        'gradient': 'gradient 3s ease infinite',
      },
      keyframes: {
        gradient: {
          '0%, 100%': {
            backgroundPosition: '0% 50%'
          },
          '50%': {
            backgroundPosition: '100% 50%'
          }
        }
      }
    },
  },
  plugins: [
    function({ addVariant }) {
      addVariant('light', '.light &')
    }
  ],
}
