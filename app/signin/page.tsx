'use client'
import { useState } from 'react'
import { signIn, getSession } from 'next-auth/react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Eye, EyeOff, Camera } from 'lucide-react'
import { FaGoogle, FaGithub } from 'react-icons/fa'
import { signInSchema, type SignInInput } from '@/lib/validations'
import { ZodError } from 'zod'

export default function SignIn() {
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [oauthLoading, setOauthLoading] = useState('')
  const [error, setError] = useState('')
  const [formData, setFormData] = useState<SignInInput>({
    email: '',
    password: ''
  })
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const validatedData = signInSchema.parse(formData);

      const result = await signIn('credentials', {
        email: validatedData.email,
        password: validatedData.password,
        redirect: false,
      })

      if (result?.error) {
        setError('Invalid email or password')
      } else if (result?.ok) {
        const session = await getSession()
        if (session?.user) {
          localStorage.setItem('user', JSON.stringify({
            name: session.user.name,
            email: session.user.email
          }))
        }
        router.push('/')
      }
    } catch (error) {
      if (error instanceof ZodError) {
        setError(error.issues[0].message)
      } else {
        console.error('Sign in error:', error)
        setError('Network error. Please try again.')
      }
    } finally {
      setLoading(false)
    }
  }

  const handleOAuthSignIn = async (provider: 'google' | 'github') => {
    setOauthLoading(provider)
    setError('')

    try {
      const result = await signIn(provider, {
        redirect: false,
        callbackUrl: '/'
      })

      if (result?.ok) {
        // Wait a bit for session to be established
        await new Promise(resolve => setTimeout(resolve, 1000))
        const session = await getSession()
        if (session?.user) {
          localStorage.setItem('user', JSON.stringify({
            name: session.user.name,
            email: session.user.email
          }))
        }
        router.push('/')
      } else if (result?.error) {
        setError('OAuth authentication failed. Please try again.')
      }
    } catch (error) {
      console.error('OAuth error:', error)
      setError('Authentication failed. Please try again.')
    } finally {
      setOauthLoading('')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-8 transition-colors duration-300 bg-gradient-to-br from-dark-bg via-navy to-darker-bg light:bg-gradient-to-br light:from-gray-50 light:via-white light:to-blue-50">
      <div className="w-full max-w-md space-y-6 sm:space-y-8">
        <div className="text-center">
          <h2 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r bg-clip-text text-transparent transition-all duration-300 from-cyan-400 to-blue-500 light:from-blue-600 light:to-purple-600">
            Welcome Back
          </h2>
          <p className="mt-2 text-sm sm:text-base transition-colors duration-300 text-slate-400 light:text-gray-600">
            Sign in to your Blue Carbon account
          </p>
        </div>

        <div className="backdrop-blur-sm rounded-xl p-6 sm:p-8 shadow-xl transition-all duration-300 bg-slate-800/50 border border-cyan-500/20 shadow-cyan-500/10 light:bg-white/80 light:border-blue-200 light:shadow-blue-500/10">
          {error && (
            <div className="mb-4 p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2 transition-colors duration-300 text-slate-300 light:text-gray-700">
                Email
              </label>
              <input
                type="email"
                required
                disabled={loading}
                className="w-full px-4 py-3 rounded-lg transition-all duration-300 disabled:opacity-50 bg-slate-700/50 border border-slate-600 text-white placeholder-slate-400 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 light:bg-gray-50 light:border-gray-300 light:text-gray-900 light:placeholder-gray-500 light:focus:border-blue-500 light:focus:ring-blue-500/20"
                placeholder="Enter your email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2 transition-colors duration-300 text-slate-300 light:text-gray-700">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  disabled={loading}
                  className="w-full px-4 py-3 rounded-lg pr-12 transition-all duration-300 disabled:opacity-50 bg-slate-700/50 border border-slate-600 text-white placeholder-slate-400 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 light:bg-gray-50 light:border-gray-300 light:text-gray-900 light:placeholder-gray-500 light:focus:border-blue-500 light:focus:ring-blue-500/20"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 transition-colors duration-300 text-slate-400 hover:text-cyan-400 light:text-gray-500 light:hover:text-blue-600"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading || oauthLoading !== ''}
              className="w-full py-3 px-4 rounded-lg font-medium transition-all duration-300 shadow-lg hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:from-cyan-600 hover:to-blue-700 shadow-cyan-500/25 hover:shadow-cyan-500/40 light:bg-gradient-to-r light:from-blue-500 light:to-purple-600 light:text-white light:hover:from-purple-600 light:hover:to-blue-700 light:shadow-blue-500/25 light:hover:shadow-blue-500/40"
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t transition-colors duration-300 border-slate-600 light:border-gray-300"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 text-sm transition-colors duration-300 bg-slate-800/50 text-slate-400 light:bg-white/80 light:text-gray-600">Or continue with</span>
              </div>
            </div>

            {/* OAuth Buttons */}
            <div className="mt-6 grid grid-cols-2 gap-3">
              <button
                onClick={() => handleOAuthSignIn('google')}
                disabled={loading || oauthLoading !== ''}
                className="w-full py-3 px-4 rounded-lg font-medium transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 bg-slate-700/50 border border-slate-600 text-slate-300 hover:bg-slate-600/50 hover:border-cyan-400/50 light:bg-gray-100 light:border-gray-300 light:text-gray-700 light:hover:bg-gray-200 light:hover:border-blue-400 flex items-center justify-center space-x-2"
              >
                {oauthLoading === 'google' ? (
                  <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <>
                    <FaGoogle size={16} />
                    <span className="hidden sm:inline">Google</span>
                  </>
                )}
              </button>
              
              <button
                onClick={() => handleOAuthSignIn('github')}
                disabled={loading || oauthLoading !== ''}
                className="w-full py-3 px-4 rounded-lg font-medium transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 bg-slate-700/50 border border-slate-600 text-slate-300 hover:bg-slate-600/50 hover:border-cyan-400/50 light:bg-gray-100 light:border-gray-300 light:text-gray-700 light:hover:bg-gray-200 light:hover:border-blue-400 flex items-center justify-center space-x-2"
              >
                {oauthLoading === 'github' ? (
                  <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <>
                    <FaGithub size={16} />
                    <span className="hidden sm:inline">GitHub</span>
                  </>
                )}
              </button>
            </div>

            {/* Face Detection Link */}
            <div className="mt-4">
              <Link
                href="/face-detection"
                className="w-full py-3 px-4 rounded-lg font-medium transition-all duration-300 shadow-lg hover:scale-105 flex items-center justify-center space-x-2 bg-gradient-to-r from-purple-500 to-pink-600 text-white hover:from-purple-600 hover:to-pink-700 shadow-purple-500/25 hover:shadow-purple-500/40 light:bg-gradient-to-r light:from-purple-500 light:to-indigo-600 light:text-white light:hover:from-indigo-600 light:hover:to-purple-700 light:shadow-purple-500/25 light:hover:shadow-purple-500/40"
              >
                <Camera size={18} />
                <span>Continue with Face ID</span>
              </Link>
            </div>
          </div>

          <p className="mt-6 text-center transition-colors duration-300 text-slate-400 light:text-gray-600 text-sm">
            Don't have an account?{' '}
            <Link
              href="/signup"
              className="font-medium transition-colors duration-300 text-cyan-400 hover:text-cyan-300 light:text-blue-600 light:hover:text-blue-800"
            >
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
