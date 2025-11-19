'use client'

import { useState } from 'react'
import { Button } from '@/components/atoms/Button'
import { Input } from '@/components/atoms/Input'

interface ChangeEmailFormProps {
  onClose: () => void
}

export function ChangeEmailForm({ onClose }: ChangeEmailFormProps) {
  const [currentEmail, setCurrentEmail] = useState('user@example.com')
  const [newEmail, setNewEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('Email change functionality requires backend API endpoint /auth/change-email')
    setLoading(false)
  }

  if (success) {
    return (
      <div className="p-6">
        <div className="text-center">
          <div className="mb-4 text-green-400 text-5xl">✓</div>
          <h3 className="text-xl font-semibold mb-2">Verification Email Sent</h3>
          <p className="text-ocean-400 mb-4">
            We&apos;ve sent a verification email to <strong>{newEmail}</strong>. Please check your
            inbox and click the link to confirm your new email address.
          </p>
          <Button onClick={onClose} className="w-full">
            Done
          </Button>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg">
          <p className="text-sm text-red-400">{error}</p>
        </div>
      )}

      <Input
        type="email"
        label="Current Email"
        value={currentEmail}
        disabled
        className="opacity-60"
      />

      <Input
        type="email"
        label="New Email"
        value={newEmail}
        onChange={(e) => setNewEmail(e.target.value)}
        placeholder="newemail@example.com"
        required
        disabled
      />

      <Input
        type="password"
        label="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Enter your password to confirm"
        helperText="For security, please confirm your current password"
        required
        disabled
      />

      <div className="flex gap-3 pt-4">
        <Button type="button" variant="secondary" onClick={onClose} className="flex-1">
          Cancel
        </Button>
        <Button type="submit" className="flex-1" isLoading={loading} disabled>
          Update Email (Not Implemented)
        </Button>
      </div>
    </form>
  )
}
