'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/atoms/Button'
import { Input } from '@/components/atoms/Input'
import { Alert } from '@/components/atoms/Alert'

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const handleResetRequest = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('Password reset functionality requires backend API endpoint /auth/forgot-password')
    setLoading(false)
  }

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 bg-ocean-950">
        <div className="w-full max-w-md">
          <div className="text-center">
            <div className="mb-4 text-green-400 text-5xl">✓</div>
            <h1 className="text-3xl font-bold mb-4">Check Your Email</h1>
            <p className="text-ocean-400 mb-6">
              We&apos;ve sent you a password reset link. Please check your inbox and follow the
              instructions to reset your password.
            </p>
            <Link href="/login">
              <Button size="lg" className="w-full">
                Back to Login
              </Button>
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-ocean-950">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">Forgot Password</h1>
          <p className="text-ocean-400">
            Enter your email and we&apos;ll send you a link to reset your password
          </p>
        </div>

        <form onSubmit={handleResetRequest} className="space-y-4">
          {error && <Alert variant="error">{error}</Alert>}

          <Alert variant="error">
            Password reset is not yet implemented. Please contact support or use the backend directly.
          </Alert>

          <Input
            type="email"
            label="Email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            disabled
          />

          <Button type="submit" size="lg" className="w-full" isLoading={loading} disabled>
            Send Reset Link (Not Implemented)
          </Button>
        </form>

        <div className="mt-6 text-center">
          <Link href="/login" className="text-sm text-ocean-400 hover:text-ocean-300">
            Back to Login
          </Link>
        </div>
      </div>
    </div>
  )
}
