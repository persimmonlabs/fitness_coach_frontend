'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/atoms/Button'
import { Input } from '@/components/atoms/Input'
import { Modal } from '@/components/atoms/Modal'

interface DeleteAccountModalProps {
  isOpen: boolean
  onClose: () => void
}

export function DeleteAccountModal({ isOpen, onClose }: DeleteAccountModalProps) {
  const router = useRouter()
  const [confirmText, setConfirmText] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleDelete = async () => {
    setError('Account deletion functionality requires backend API endpoint /auth/delete-account')
  }

  return (
    <div className="space-y-4">
      <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg">
        <h4 className="font-semibold text-red-400 mb-2">Warning: This action cannot be undone</h4>
        <p className="text-sm text-ocean-400">
          Deleting your account will permanently remove all your data, including:
        </p>
        <ul className="text-sm text-ocean-400 list-disc list-inside mt-2 space-y-1">
          <li>Profile information</li>
          <li>Meal logs and nutrition data</li>
          <li>Workout history</li>
          <li>Goals and progress tracking</li>
        </ul>
      </div>

      {error && (
        <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg">
          <p className="text-sm text-red-400">{error}</p>
        </div>
      )}

      <div>
        <label className="block text-sm font-medium mb-2">
          Type <span className="font-bold text-red-400">DELETE</span> to confirm
        </label>
        <Input
          value={confirmText}
          onChange={(e) => setConfirmText(e.target.value)}
          placeholder="DELETE"
          disabled
        />
      </div>

      <Input
        type="password"
        label="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Enter your password"
        disabled
      />

      <div className="flex gap-3 pt-4">
        <Button variant="secondary" onClick={onClose} className="flex-1">
          Cancel
        </Button>
        <Button
          variant="primary"
          onClick={handleDelete}
          className="flex-1 bg-red-600 hover:bg-red-700"
          isLoading={loading}
          disabled
        >
          Delete Account (Not Implemented)
        </Button>
      </div>
    </div>
  )
}
