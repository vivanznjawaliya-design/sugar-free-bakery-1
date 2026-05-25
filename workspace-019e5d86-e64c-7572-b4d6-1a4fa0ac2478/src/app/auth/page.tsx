'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import Link from 'next/link'
import { Eye, EyeOff, Smartphone, Mail } from 'lucide-react'

type AuthMode = 'login' | 'signup'

export default function AuthPage() {
  const [mode, setMode] = useState<AuthMode>('login')
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [loadingText, setLoadingText] = useState('')
  const [phoneNumber, setPhoneNumber] = useState('')
  const [otp, setOtp] = useState('')
  const [otpSent, setOtpSent] = useState(false)

  const loadingTexts = [
    'Preparing your emotional support dessert...',
    'Whisking up something special...',
    'Measuring exactly zero sugar...',
    'Adding extra luxury...',
    'Your treat is almost ready...',
  ]

  const handleOTPRequest = () => {
    if (!phoneNumber) return
    
    setIsLoading(true)
    let textIndex = 0
    
    const interval = setInterval(() => {
      setLoadingText(loadingTexts[textIndex % loadingTexts.length])
      textIndex++
    }, 2000)

    setTimeout(() => {
      clearInterval(interval)
      setIsLoading(false)
      setOtpSent(true)
    }, 6000)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    
    let textIndex = 0
    const interval = setInterval(() => {
      setLoadingText(loadingTexts[textIndex % loadingTexts.length])
      textIndex++
    }, 2000)

    setTimeout(() => {
      clearInterval(interval)
      setIsLoading(false)
      setLoadingText('')
    }, 4000)
  }

  return (
    <div className="min-h-screen flex">
      {/* Left Panel - Decorative */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-lavender-300 via-lavender-200 to-lavender-100 relative overflow-hidden">
        {/* Floating Elements */}
        <motion.div
          animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 6, repeat: Infinity }}
          className="absolute top-20 left-20 text-6xl opacity-60"
        >
          🧁
        </motion.div>
        <motion.div
          animate={{ y: [0, 15, 0], rotate: [0, -5, 0] }}
          transition={{ duration: 5, repeat: Infinity, delay: 1 }}
          className="absolute top-40 right-32 text-5xl opacity-50"
        >
          🍰
        </motion.div>
        <motion.div
          animate={{ y: [0, -25, 0] }}
          transition={{ duration: 7, repeat: Infinity, delay: 0.5 }}
          className="absolute bottom-40 left-32 text-4xl opacity-45"
        >
          🍪
        </motion.div>
        <motion.div
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, delay: 2 }}
          className="absolute bottom-32 right-20 text-5xl opacity-55"
        >
          🥐
        </motion.div>
        
        {/* Large Text */}
        <div className="absolute inset-0 flex items-center justify-center p-12">
          <div className="text-center">
            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="text-9xl mb-8"
            >
              🧁
            </motion.div>
            <h2 className="font-display text-4xl text-lavender-700 mb-4">
              Sweet Enough to Heal Emotional Damage
            </h2>
            <p className="font-hand text-xl text-lavender-500">
              Your journey to guilt-free happiness starts here.
            </p>
          </div>
        </div>

        {/* Decorative Circles */}
        <div className="absolute -bottom-32 -left-32 w-64 h-64 rounded-full bg-lavender-400/20 blur-3xl" />
        <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-white/30 blur-2xl" />
      </div>

      {/* Right Panel - Auth Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 md:p-12">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full max-w-md"
        >
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 mb-8">
            <motion.span
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
              className="text-3xl"
            >
              🧁
            </motion.span>
            <div>
              <span className="font-display text-xl font-bold text-lavender-700">
                Sugar Free
              </span>
              <span className="block text-xs text-lavender-500 font-hand text-right -mt-1">
                bakery
              </span>
            </div>
          </Link>

          {/* Toggle */}
          <div className="flex bg-lavender-100 rounded-full p-1 mb-8">
            <button
              onClick={() => setMode('login')}
              className={`flex-1 py-3 rounded-full text-sm font-medium transition-all ${
                mode === 'login'
                  ? 'bg-lavender-500 text-white shadow-lavender'
                  : 'text-lavender-600 hover:text-lavender-700'
              }`}
            >
              Login
            </button>
            <button
              onClick={() => setMode('signup')}
              className={`flex-1 py-3 rounded-full text-sm font-medium transition-all ${
                mode === 'signup'
                  ? 'bg-lavender-500 text-white shadow-lavender'
                  : 'text-lavender-600 hover:text-lavender-700'
              }`}
            >
              Sign Up
            </button>
          </div>

          {/* Form */}
          <AnimatePresence mode="wait">
            {isLoading ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="glass rounded-3xl p-8 text-center"
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                  className="text-6xl mb-6"
                >
                  🧁
                </motion.div>
                <p className="font-hand text-lg text-lavender-500">
                  {loadingText || 'Loading...'}
                </p>
                <div className="flex justify-center gap-1 mt-4">
                  {[0, 1, 2].map((i) => (
                    <motion.span
                      key={i}
                      animate={{ y: [0, -5, 0] }}
                      transition={{
                        duration: 0.6,
                        repeat: Infinity,
                        delay: i * 0.1,
                      }}
                      className="w-2 h-2 bg-lavender-400 rounded-full"
                    />
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.form
                key={mode}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                onSubmit={handleSubmit}
                className="space-y-6"
              >
                <div className="glass rounded-3xl p-8">
                  <h3 className="font-display text-2xl text-lavender-700 mb-2">
                    {mode === 'login' ? 'Welcome Back!' : 'Join the Sugar-Free Revolution'}
                  </h3>
                  <p className="text-lavender-400 text-sm mb-6">
                    {mode === 'login'
                      ? "Enter your credentials to access your emotional support desserts."
                      : "Create an account for exclusive deals and faster checkout."}
                  </p>

                  {/* Form Fields */}
                  <div className="space-y-4">
                    {mode === 'signup' && (
                      <div>
                        <label className="block text-sm text-lavender-500 mb-2">Full Name</label>
                        <input
                          type="text"
                          placeholder="Dessert Enthusiast"
                          className="w-full px-4 py-3 bg-lavender-50 rounded-xl border border-lavender-200 focus:outline-none focus:ring-2 focus:ring-lavender-300 focus:border-transparent placeholder:text-lavender-300 text-lavender-700"
                        />
                      </div>
                    )}

                    <div>
                      <label className="block text-sm text-lavender-500 mb-2">Email</label>
                      <div className="relative">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-lavender-400" />
                        <input
                          type="email"
                          placeholder="you@example.com"
                          className="w-full pl-12 pr-4 py-3 bg-lavender-50 rounded-xl border border-lavender-200 focus:outline-none focus:ring-2 focus:ring-lavender-300 focus:border-transparent placeholder:text-lavender-300 text-lavender-700"
                        />
                      </div>
                    </div>

                    {/* Phone OTP Section */}
                    <div>
                      <label className="block text-sm text-lavender-500 mb-2">Phone Number</label>
                      <div className="flex gap-2">
                        <div className="relative flex-1">
                          <Smartphone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-lavender-400" />
                          <input
                            type="tel"
                            value={phoneNumber}
                            onChange={(e) => setPhoneNumber(e.target.value)}
                            placeholder="+1 (555) 123-4567"
                            className="w-full pl-12 pr-4 py-3 bg-lavender-50 rounded-xl border border-lavender-200 focus:outline-none focus:ring-2 focus:ring-lavender-300 focus:border-transparent placeholder:text-lavender-300 text-lavender-700"
                          />
                        </div>
                        {!otpSent ? (
                          <motion.button
                            type="button"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={handleOTPRequest}
                            className="px-4 py-3 bg-lavender-500 text-white rounded-xl font-medium text-sm hover:bg-lavender-600 transition-colors"
                          >
                            Send OTP
                          </motion.button>
                        ) : (
                          <span className="px-4 py-3 bg-mint-light text-green-700 rounded-xl font-medium text-sm">
                            ✓ Sent
                          </span>
                        )}
                      </div>
                    </div>

                    {/* OTP Input */}
                    {otpSent && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                      >
                        <label className="block text-sm text-lavender-500 mb-2">Enter OTP</label>
                        <input
                          type="text"
                          value={otp}
                          onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                          placeholder="• • • • • •"
                          maxLength={6}
                          className="w-full px-4 py-3 bg-lavender-50 rounded-xl border border-lavender-200 focus:outline-none focus:ring-2 focus:ring-lavender-300 focus:border-transparent placeholder:text-lavender-300 text-lavender-700 text-center tracking-widest font-mono text-lg"
                        />
                      </motion.div>
                    )}

                    <div>
                      <label className="block text-sm text-lavender-500 mb-2">Password</label>
                      <div className="relative">
                        <input
                          type={showPassword ? 'text' : 'password'}
                          placeholder="••••••••"
                          className="w-full px-4 py-3 pr-12 bg-lavender-50 rounded-xl border border-lavender-200 focus:outline-none focus:ring-2 focus:ring-lavender-300 focus:border-transparent placeholder:text-lavender-300 text-lavender-700"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-lavender-400 hover:text-lavender-600 transition-colors"
                        >
                          {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full mt-6 py-4 bg-lavender-500 text-white rounded-full font-medium text-lg hover:bg-lavender-600 transition-all shadow-lavender hover:shadow-lavender-lg"
                  >
                    {mode === 'login' ? 'Login' : 'Create Account'}
                  </motion.button>

                  {/* Divider */}
                  <div className="flex items-center gap-4 my-6">
                    <div className="flex-1 h-px bg-lavender-200" />
                    <span className="text-lavender-400 text-sm">or</span>
                    <div className="flex-1 h-px bg-lavender-200" />
                  </div>

                  {/* Google Auth */}
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-4 glass rounded-full font-medium flex items-center justify-center gap-3 hover:bg-lavender-100 transition-colors"
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                    </svg>
                    Continue with Google
                  </motion.button>
                </div>

                {/* Footer Text */}
                <p className="text-center text-lavender-400 text-sm">
                  {mode === 'login' ? (
                    <>
                      Don't have an account?{' '}
                      <button
                        type="button"
                        onClick={() => setMode('signup')}
                        className="text-lavender-500 font-medium hover:text-lavender-600"
                      >
                        Sign up
                      </button>
                    </>
                  ) : (
                    <>
                      Already have an account?{' '}
                      <button
                        type="button"
                        onClick={() => setMode('login')}
                        className="text-lavender-500 font-medium hover:text-lavender-600"
                      >
                        Login
                      </button>
                    </>
                  )}
                </p>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  )
}