'use client'

import { useState } from 'react'

interface NotificationSetting {
  id: string
  label: string
  description: string
  enabled: boolean
}

export function NotificationPreferences() {
  const [settings] = useState<NotificationSetting[]>([
    {
      id: 'meal_reminders',
      label: 'Meal Reminders',
      description: 'Get reminded to log your meals',
      enabled: true,
    },
    {
      id: 'goal_updates',
      label: 'Goal Progress',
      description: 'Updates on your fitness goals',
      enabled: true,
    },
    {
      id: 'weekly_summary',
      label: 'Weekly Summary',
      description: 'Receive a weekly progress summary',
      enabled: false,
    },
  ])

  const [error] = useState<string | null>('Notification preferences require backend API endpoint')

  return (
    <div className="space-y-4">
      {error && (
        <div className="p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
          <p className="text-sm text-yellow-400">{error}</p>
        </div>
      )}

      <div className="space-y-3">
        {settings.map((setting) => (
          <div
            key={setting.id}
            className="flex items-center justify-between p-4 bg-ocean-800/30 rounded-lg opacity-50"
          >
            <div className="flex-1">
              <h4 className="font-medium">{setting.label}</h4>
              <p className="text-sm text-ocean-400">{setting.description}</p>
            </div>
            <button
              type="button"
              disabled
              className="relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-not-allowed bg-ocean-700"
            >
              <span className="inline-block h-4 w-4 transform rounded-full bg-white translate-x-1" />
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
