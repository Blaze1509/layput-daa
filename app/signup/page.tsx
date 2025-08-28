'use client'
import { useState } from 'react'
import { signIn } from 'next-auth/react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Eye, EyeOff, Camera } from 'lucide-react'
import { signUpSchema, type SignUpInput } from '@/lib/validations'
import { ZodError } from 'zod'

export default function SignUp() {
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [formData, setFormData] = useState<SignUpInput>({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  })
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      // Validate with Zod
      const validatedData = signUpSchema.parse(formData);

      const response = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(validatedData),
      })

      const data = await response.json()

      if (response.ok) {
        setSuccess(true)
        
        // Auto sign in after successful registration
        const result = await signIn('credentials', {
          email: validatedData.email,
          password: validatedData.password,
          redirect: false,
        })

        if (result?.ok) {
          // Store user data in localStorage for navbar compatibility
          localStorage.setItem('user', JSON.stringify({
            name: data.user.username,
            email: data.user.email
          }))
          
          // Redirect to home page after successful signup and signin
          setTimeout(() => {
            router.push('/')
          }, 1000)
        }
      } else {
        setError(data.error || 'Sign up failed')
      }
    } catch (error) {
      if (error instanceof ZodError) {
        setError(error.issues[0].message)
      } else {
        console.error('Sign up error:', error)
        setError('Network error. Please try again.')
      }
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <div className="
        min-h-screen flex items-center justify-center px-4 py-8 transition-colors duration-300
        bg-gradient-to-br from-dark-bg via-navy to-darker-bg
        light:bg-gradient-to-br light:from-gray-50 light:via-white light:to-blue-50
      ">
        <div className="max-w-md w-full space-y-8 text-center">
          <div className="
            backdrop-blur-sm rounded-xl p-8 shadow-xl transition-all duration-300
            bg-slate-800/50 border border-green-500/20 shadow-green-500/10
            light:bg-white/80 light:border-green-200 light:shadow-green-500/10
          ">
            <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-white light:text-gray-900 mb-2">
              Account Created Successfully!
            </h2>
            <p className="text-gray-400 light:text-gray-600 mb-4">
              You're being signed in and redirected to the home page...
            </p>
            <div className="w-full bg-gray-700 light:bg-gray-200 rounded-full h-2">
              <div className="bg-green-500 h-2 rounded-full animate-pulse" style={{ width: '100%' }}></div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="
      min-h-screen flex items-center justify-center px-4 py-8 transition-colors duration-300
      bg-gradient-to-br from-dark-bg via-navy to-darker-bg
      light:bg-gradient-to-br light:from-gray-50 light:via-white light:to-blue-50
    ">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <h2 className="
            text-4xl font-bold bg-gradient-to-r bg-clip-text text-transparent transition-all duration-300
            from-cyan-400 to-blue-500
            light:from-blue-600 light:to-purple-600
          ">
            Create Account
          </h2>
          <p className="
            mt-2 transition-colors duration-300
            text-slate-400
            light:text-gray-600
          ">Join the Blue Carbon ecosystem</p>
        </div>

        <div className="
          backdrop-blur-sm rounded-xl p-8 shadow-xl transition-all duration-300
          bg-slate-800/50 border border-cyan-500/20 shadow-cyan-500/10
          light:bg-white/80 light:border-blue-200 light:shadow-blue-500/10
        ">
          {error && (
            <div className="mb-4 p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="
                block text-sm font-medium mb-2 transition-colors duration-300
                text-slate-300
                light:text-gray-700
              ">
                Username
              </label>
              <input
                type="text"
                required
                disabled={loading}
                className="
                  w-full px-4 py-3 rounded-lg transition-all duration-300 disabled:opacity-50
                  bg-slate-700/50 border border-slate-600 text-white placeholder-slate-400 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20
                  light:bg-gray-50 light:border-gray-300 light:text-gray-900 light:placeholder-gray-500 light:focus:border-blue-500 light:focus:ring-blue-500/20
                "
                placeholder="Choose a username"
                value={formData.username}
                onChange={(e) => setFormData({...formData, username: e.target.value})}
              />
            </div>

            <div>
              <label className="
                block text-sm font-medium mb-2 transition-colors duration-300
                text-slate-300
                light:text-gray-700
              ">
                Email
              </label>
              <input
                type="email"
                required
                disabled={loading}
                className="
                  w-full px-4 py-3 rounded-lg transition-all duration-300 disabled:opacity-50
                  bg-slate-700/50 border border-slate-600 text-white placeholder-slate-400 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20
                  light:bg-gray-50 light:border-gray-300 light:text-gray-900 light:placeholder-gray-500 light:focus:border-blue-500 light:focus:ring-blue-500/20
                "
                placeholder="Enter your email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </div>

            <div>
              <label className="
                block text-sm font-medium mb-2 transition-colors duration-300
                text-slate-300
                light:text-gray-700
              ">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  disabled={loading}
                  className="
                    w-full px-4 py-3 rounded-lg pr-12 transition-all duration-300 disabled:opacity-50
                    bg-slate-700/50 border border-slate-600 text-white placeholder-slate-400 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20
                    light:bg-gray-50 light:border-gray-300 light:text-gray-900 light:placeholder-gray-500 light:focus:border-blue-500 light:focus:ring-blue-500/20
                  "
                  placeholder="Create a password"
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="
                    absolute right-3 top-1/2 transform -translate-y-1/2 transition-colors duration-300
                    text-slate-400 hover:text-cyan-400
                    light:text-gray-500 light:hover:text-blue-600
                  "
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <div>
              <label className="
                block text-sm font-medium mb-2 transition-colors duration-300
                text-slate-300
                light:text-gray-700
              ">
                Confirm Password
              </label>
              <input
                type="password"
                required
                disabled={loading}
                className="
                  w-full px-4 py-3 rounded-lg transition-all duration-300 disabled:opacity-50
                  bg-slate-700/50 border border-slate-600 text-white placeholder-slate-400 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20
                  light:bg-gray-50 light:border-gray-300 light:text-gray-900 light:placeholder-gray-500 light:focus:border-blue-500 light:focus:ring-blue-500/20
                "
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="
                w-full py-3 px-4 rounded-lg font-medium transition-all duration-300 shadow-lg hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100
                bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:from-cyan-600 hover:to-blue-700 shadow-cyan-500/25 hover:shadow-cyan-500/40
                light:bg-gradient-to-r light:from-blue-500 light:to-purple-600 light:text-white light:hover:from-purple-600 light:hover:to-blue-700 light:shadow-blue-500/25 light:hover:shadow-blue-500/40
              "
            >
              {loading ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>

          <p className="
            mt-6 text-center transition-colors duration-300
            text-slate-400
            light:text-gray-600
          ">
            Already have an account?{' '}
            <Link
              href="/signin"
              className="
                font-medium transition-colors duration-300
                text-cyan-400 hover:text-cyan-300
                light:text-blue-600 light:hover:text-blue-800
              "
            >
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
