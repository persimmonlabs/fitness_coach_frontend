'use client'

import { useState } from 'react'
import { Button } from '@/components/atoms/Button'
import { Input } from '@/components/atoms/Input'

interface ChangePasswordFormProps {
  onClose: () => void
}

export function ChangePasswordForm({ onClose }: ChangePasswordFormProps) {
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  const getPasswordStrength = (password: string): {
    strength: 'weak' | 'medium' | 'strong'
    color: string
    label: string
  } => {
    if (password.length < 8) {
      return { strength: 'weak', color: 'bg-red-500', label: 'Too short' }
    }

    let score = 0
    if (password.length >= 12) score++
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++
    if (/\d/.test(password)) score++
    if (/[^a-zA-Z\d]/.test(password)) score++

    if (score < 2) {
      return { strength: 'weak', color: 'bg-red-500', label: 'Weak' }
    } else if (score < 4) {
      return { strength: 'medium', color: 'bg-yellow-500', label: 'Medium' }
    } else {
      return { strength: 'strong', color: 'bg-green-500', label: 'Strong' }
    }
  }

  const passwordStrength = getPasswordStrength(newPassword)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('Password change functionality requires backend API endpoint /auth/change-password')
    setLoading(false)
  }

  if (success) {
    return (
      <div className="p-6">
        <div className="text-center">
          <div className="mb-4 text-green-400 text-5xl">✓</div>
          <h3 className="text-xl font-semibold mb-2">Password Changed</h3>
          <p className="text-ocean-400 mb-4">Your password has been updated successfully.</p>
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
        type="password"
        label="Current Password"
        value={currentPassword}
        onChange={(e) => setCurrentPassword(e.target.value)}
        required
        disabled
      />

      <div>
        <Input
          type="password"
          label="New Password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          required
          disabled
        />
        {newPassword && (
          <div className="mt-2">
            <div className="flex items-center gap-2 mb-1">
              <div className="flex-1 h-1 bg-ocean-800 rounded-full overflow-hidden">
                <div
                  className={`h-full ${passwordStrength.color} transition-all`}
                  style={{
                    width:
                      passwordStrength.strength === 'weak'
                        ? '33%'
                        : passwordStrength.strength === 'medium'
                        ? '66%'
                        : '100%',
                  }}
                />
              </div>
              <span className="text-xs text-ocean-400">{passwordStrength.label}</span>
            </div>
          </div>
        )}
      </div>

      <Input
        type="password"
        label="Confirm New Password"
        value={confirmPassword}
        onChange={(e) => setConfirmPassword(e.target.value)}
        required
        disabled
      />

      <div className="flex gap-3 pt-4">
        <Button type="button" variant="secondary" onClick={onClose} className="flex-1">
          Cancel
        </Button>
        <Button type="submit" className="flex-1" isLoading={loading} disabled>
          Change Password (Not Implemented)
        </Button>
      </div>
    </form>
  )
}
