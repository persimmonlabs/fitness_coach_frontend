'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useLoginMutation } from '@/store/api/authApi'
import { useAppDispatch } from '@/store'
import { setAuth } from '@/store/slices/authSlice'
import { setToken } from '@/lib/auth'
import { Button } from '@/components/atoms/Button'
import { Input } from '@/components/atoms/Input'
import { Alert } from '@/components/atoms/Alert'
import { toast } from 'sonner'

export default function LoginPage() {
  const router = useRouter()
  const dispatch = useAppDispatch()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [login, { isLoading, error }] = useLoginMutation()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      const response = await login({ email, password }).unwrap()

      // Save token
      setToken(response.token)

      // Update Redux state
      dispatch(setAuth({ user: response.user, token: response.token }))

      // Redirect based on onboarding status
      if (!response.user.onboarding_completed) {
        router.push('/onboarding')
      } else {
        router.push('/home')
      }

      toast.success('Welcome back!')
    } catch (err: any) {
      toast.error(err?.data?.error || 'Login failed. Please try again.')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-ocean-950">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">Welcome Back</h1>
          <p className="text-ocean-400">Sign in to your Lumen account</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          {error && (
            <Alert variant="error">
              Login failed. Please check your credentials.
            </Alert>
          )}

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
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <Button type="submit" size="lg" className="w-full" isLoading={isLoading}>
            Sign In
          </Button>
        </form>

        <div className="mt-6 text-center space-y-2">
          <p className="text-sm text-ocean-400">
            Don&apos;t have an account?{' '}
            <Link href="/signup" className="text-ocean-300 hover:text-ocean-200 font-medium">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
