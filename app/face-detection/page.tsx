'use client'
import { useEffect, useRef } from 'react'
import Link from 'next/link'

export default function FaceDetection() {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    async function startCamera() {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true })
        if (videoRef.current) {
          videoRef.current.srcObject = stream
        }
      } catch (error) {
        console.error('Error accessing camera:', error)
      }
    }

    startCamera()

    return () => {
      if (videoRef.current?.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream
        stream.getTracks().forEach(track => track.stop())
      }
    }
  }, [])

  return (
    <div className="
      min-h-screen flex items-center justify-center px-4 transition-colors duration-300
      bg-gradient-to-br from-dark-bg via-navy to-darker-bg
      light:bg-gradient-to-br light:from-gray-50 light:via-white light:to-purple-50
    ">
      <div className="max-w-2xl w-full space-y-8">
        <div className="text-center">
          <h2 className="
            text-4xl font-bold bg-gradient-to-r bg-clip-text text-transparent transition-all duration-300
            from-purple-400 to-pink-500
            light:from-purple-600 light:to-indigo-600
          ">
            Face Authentication
          </h2>
          <p className="
            mt-2 transition-colors duration-300
            text-slate-400
            light:text-gray-600
          ">Look at the camera for authentication</p>
        </div>

        <div className="
          backdrop-blur-sm rounded-xl p-8 shadow-xl transition-all duration-300
          bg-slate-800/50 border border-purple-500/20 shadow-purple-500/10
          light:bg-white/80 light:border-purple-200 light:shadow-purple-500/10
        ">
          <div className="relative">
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="
                w-full h-96 rounded-lg object-cover transition-all duration-300
                bg-slate-700
                light:bg-gray-200
              "
            />
            <div className="
              absolute inset-0 border-2 rounded-lg pointer-events-none transition-colors duration-300
              border-purple-500/50
              light:border-purple-400/50
            ">
              <div className="
                absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 transition-colors duration-300
                border-purple-400
                light:border-purple-600
              "></div>
              <div className="
                absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 transition-colors duration-300
                border-purple-400
                light:border-purple-600
              "></div>
              <div className="
                absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 transition-colors duration-300
                border-purple-400
                light:border-purple-600
              "></div>
              <div className="
                absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 transition-colors duration-300
                border-purple-400
                light:border-purple-600
              "></div>
            </div>
          </div>

          <div className="mt-6 text-center">
            <div className="
              inline-flex items-center space-x-2 transition-colors duration-300
              text-purple-400
              light:text-purple-600
            ">
              <div className="
                w-2 h-2 rounded-full animate-pulse
                bg-purple-400
                light:bg-purple-600
              "></div>
              <span>Scanning...</span>
            </div>
          </div>

          <div className="mt-8 flex justify-center space-x-4">
            <button className="
              py-3 px-6 rounded-lg font-medium transition-all duration-300 shadow-lg hover:scale-105
              bg-gradient-to-r from-purple-500 to-pink-600 text-white hover:from-purple-600 hover:to-pink-700 shadow-purple-500/25 hover:shadow-purple-500/40
              light:bg-gradient-to-r light:from-purple-500 light:to-indigo-600 light:text-white light:hover:from-indigo-600 light:hover:to-purple-700 light:shadow-purple-500/25 light:hover:shadow-purple-500/40
            ">
              Authenticate
            </button>
            <Link
              href="/signin"
              className="
                py-3 px-6 rounded-lg font-medium transition-all duration-300 hover:scale-105
                bg-slate-700/50 border border-slate-600 text-slate-300 hover:bg-slate-600/50 hover:border-purple-400/50
                light:bg-gray-100 light:border-gray-300 light:text-gray-700 light:hover:bg-gray-200 light:hover:border-purple-400
              "
            >
              Back to Sign In
            </Link>
          </div>
        </div>

        <div className="
          text-center text-sm transition-colors duration-300
          text-slate-500
          light:text-gray-500
        ">
          <p>Your face data is processed locally and securely</p>
        </div>
      </div>
    </div>
  )
}
