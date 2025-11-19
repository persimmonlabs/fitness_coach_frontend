'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/atoms/Button'
import { Input } from '@/components/atoms/Input'
import { Alert } from '@/components/atoms/Alert'

export default function ResetPasswordPage() {
  const router = useRouter()
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('Password reset functionality requires backend API endpoint /auth/reset-password')
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-ocean-950">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">Reset Password</h1>
          <p className="text-ocean-400">Enter your new password</p>
        </div>

        <form onSubmit={handleReset} className="space-y-4">
          {error && <Alert variant="error">{error}</Alert>}

          <Alert variant="error">
            Password reset is not yet implemented. Please contact support.
          </Alert>

          <Input
            type="password"
            label="New Password"
            placeholder="At least 6 characters"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            disabled
          />

          <Input
            type="password"
            label="Confirm Password"
            placeholder="Re-enter your password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
            disabled
          />

          <Button type="submit" size="lg" className="w-full" isLoading={loading} disabled>
            Reset Password (Not Implemented)
          </Button>
        </form>
      </div>
    </div>
  )
}
