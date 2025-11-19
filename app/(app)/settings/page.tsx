'use client'

import { useState } from 'react'
import { Button } from '@/components/atoms/Button'
import { Card } from '@/components/atoms/Card'
import { ChangeEmailForm } from '@/components/molecules/ChangeEmailForm'
import { ChangePasswordForm } from '@/components/molecules/ChangePasswordForm'
import { DeleteAccountModal } from '@/components/molecules/DeleteAccountModal'
import { DataExportButton } from '@/components/molecules/DataExportButton'
import { NotificationPreferences } from '@/components/molecules/NotificationPreferences'
import { useAppSelector } from '@/store'

export default function SettingsPage() {
  const [showEmailForm, setShowEmailForm] = useState(false)
  const [showPasswordForm, setShowPasswordForm] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)

  const { user } = useAppSelector((state) => state.auth)

  const userName = user?.name || user?.email?.split('@')[0] || 'User'
  const userEmail = user?.email || 'No email'

  return (
    <div className="p-6 pb-24 space-y-6">
      <h2 className="text-2xl font-bold">Settings</h2>

      {/* Account Information */}
      <Card>
        <h3 className="font-semibold mb-4">Account Information</h3>
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm text-ocean-400">Email</p>
              <p className="text-sm">{userEmail}</p>
            </div>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setShowEmailForm(true)}
            >
              Change
            </Button>
          </div>
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm text-ocean-400">Name</p>
              <p className="text-sm">{userName}</p>
            </div>
            <Button variant="secondary" size="sm">
              Edit
            </Button>
          </div>
        </div>
      </Card>

      {/* Security */}
      <Card>
        <h3 className="font-semibold mb-4">Security</h3>
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm text-ocean-400">Password</p>
              <p className="text-sm">••••••••</p>
            </div>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setShowPasswordForm(true)}
            >
              Change
            </Button>
          </div>
        </div>
      </Card>

      {/* Preferences */}
      <Card>
        <h3 className="font-semibold mb-4">Notification Preferences</h3>
        <NotificationPreferences />
      </Card>

      {/* Data Management */}
      <Card>
        <h3 className="font-semibold mb-4">Data Management</h3>
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm text-ocean-400">Export Your Data</p>
              <p className="text-caption">Download all your data as JSON</p>
            </div>
            <DataExportButton />
          </div>
        </div>
      </Card>

      {/* Danger Zone */}
      <Card variant="outlined" className="border-2 border-red-900/50">
        <h3 className="font-semibold mb-2 text-red-400">Danger Zone</h3>
        <p className="text-sm text-ocean-400 mb-4">
          Irreversible and destructive actions
        </p>
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm text-red-400">Delete Account</p>
              <p className="text-caption">
                Permanently delete your account and all data
              </p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="text-red-400 hover:text-red-300 hover:bg-red-950/20"
              onClick={() => setShowDeleteModal(true)}
            >
              Delete
            </Button>
          </div>
        </div>
      </Card>

      {/* Modals */}
      {showEmailForm && (
        <ChangeEmailForm onClose={() => setShowEmailForm(false)} />
      )}
      {showPasswordForm && (
        <ChangePasswordForm onClose={() => setShowPasswordForm(false)} />
      )}
      {showDeleteModal && (
        <DeleteAccountModal isOpen={showDeleteModal} onClose={() => setShowDeleteModal(false)} />
      )}
    </div>
  )
}
