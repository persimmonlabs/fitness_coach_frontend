'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useRegisterMutation } from '@/store/api/authApi'
import { useAppDispatch } from '@/store'
import { setAuth } from '@/store/slices/authSlice'
import { setToken } from '@/lib/auth'
import { Button } from '@/components/atoms/Button'
import { Input } from '@/components/atoms/Input'
import { Alert } from '@/components/atoms/Alert'
import { toast } from 'sonner'

export default function SignupPage() {
  const router = useRouter()
  const dispatch = useAppDispatch()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [agreedToTerms, setAgreedToTerms] = useState(false)
  const [register, { isLoading, error }] = useRegisterMutation()

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!agreedToTerms) {
      toast.error('You must agree to the Terms of Service and Privacy Policy')
      return
    }

    if (password !== confirmPassword) {
      toast.error('Passwords do not match')
      return
    }

    if (password.length < 6) {
      toast.error('Password must be at least 6 characters')
      return
    }

    try {
      const response = await register({ email, password, name }).unwrap()

      // Save token
      setToken(response.token)

      // Update Redux state
      dispatch(setAuth({ user: response.user, token: response.token }))

      // Redirect to onboarding
      router.push('/onboarding')

      toast.success('Account created successfully!')
    } catch (err: any) {
      toast.error(err?.data?.error || 'Registration failed. Please try again.')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-ocean-950">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">Create Account</h1>
          <p className="text-ocean-400">Join Lumen to track your nutrition</p>
        </div>

        <form onSubmit={handleSignup} className="space-y-4">
          {error && (
            <Alert variant="error">
              Registration failed. Please try again.
            </Alert>
          )}

          <Input
            type="text"
            label="Name"
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <Input
            type="email"
            label="Email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <Input
            type="password"
            label="Password"
            placeholder="At least 6 characters"
            helperText="Must be at least 6 characters long"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <Input
            type="password"
            label="Confirm Password"
            placeholder="Re-enter your password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />

          <div className="flex items-start gap-3">
            <input
              type="checkbox"
              id="terms"
              checked={agreedToTerms}
              onChange={(e) => setAgreedToTerms(e.target.checked)}
              className="mt-1 w-4 h-4 rounded border-ocean-700 bg-ocean-800 text-ocean-400 focus:ring-ocean-500 focus:ring-offset-ocean-900"
              required
            />
            <label htmlFor="terms" className="text-sm text-ocean-400">
              I agree to the{' '}
              <a
                href="/terms"
                target="_blank"
                rel="noopener noreferrer"
                className="text-ocean-300 hover:text-ocean-200 underline"
              >
                Terms of Service
              </a>{' '}
              and{' '}
              <a
                href="/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-ocean-300 hover:text-ocean-200 underline"
              >
                Privacy Policy
              </a>
            </label>
          </div>

          <Button type="submit" size="lg" className="w-full" isLoading={isLoading}>
            Sign Up
          </Button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-sm text-ocean-400">
            Already have an account?{' '}
            <Link href="/login" className="text-ocean-300 hover:text-ocean-200 font-medium">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
