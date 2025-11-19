'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useCreateActivityMutation } from '@/store/api/activitiesApi'
import { Button } from '@/components/atoms/Button'
import { Card } from '@/components/atoms/Card'
import { ArrowLeftIcon } from '@heroicons/react/24/outline'
import { toast } from 'sonner'

const ACTIVITY_TYPES = [
  'running',
  'walking',
  'cycling',
  'swimming',
  'weightlifting',
  'yoga',
  'pilates',
  'hiit',
  'cardio',
  'sports',
  'other'
]

export default function AddActivityPage() {
  const router = useRouter()
  const [createActivity, { isLoading }] = useCreateActivityMutation()

  const [formData, setFormData] = useState({
    activity_type: 'running',
    start_time: new Date().toISOString().slice(0, 16),
    duration_minutes: '',
    calories_burned: '',
    avg_heart_rate: '',
    notes: ''
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.duration_minutes) {
      toast.error('Please enter duration')
      return
    }

    try {
      await createActivity({
        activity_type: formData.activity_type,
        start_time: formData.start_time,
        duration_seconds: parseInt(formData.duration_minutes) * 60,
        calories_burned: formData.calories_burned ? parseFloat(formData.calories_burned) : undefined,
        avg_heart_rate: formData.avg_heart_rate ? parseFloat(formData.avg_heart_rate) : undefined,
        source: 'manual',
        notes: formData.notes || undefined,
      }).unwrap()

      toast.success('Activity logged successfully!')
      router.push('/activities')
    } catch (err) {
      toast.error('Failed to log activity')
    }
  }

  return (
    <div className="pb-24">
      <header className="p-6 flex items-center justify-between sticky top-0 bg-ocean-900 z-10">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => router.back()}
          leftIcon={<ArrowLeftIcon className="w-5 h-5" />}
        >
          Back
        </Button>
      </header>

      <div className="px-6">
        <h1 className="text-2xl font-bold mb-6">Add Activity</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Card className="p-4">
            <label className="block text-sm font-medium mb-2">
              Activity Type *
            </label>
            <select
              value={formData.activity_type}
              onChange={(e) => setFormData({ ...formData, activity_type: e.target.value })}
              className="w-full bg-ocean-700 text-white rounded-lg px-4 py-2 border border-ocean-600 focus:outline-none focus:ring-2 focus:ring-ocean-500 capitalize"
              required
            >
              {ACTIVITY_TYPES.map((type) => (
                <option key={type} value={type} className="capitalize">
                  {type.replace('_', ' ')}
                </option>
              ))}
            </select>
          </Card>

          <Card className="p-4">
            <label className="block text-sm font-medium mb-2">
              Start Time *
            </label>
            <input
              type="datetime-local"
              value={formData.start_time}
              onChange={(e) => setFormData({ ...formData, start_time: e.target.value })}
              className="w-full bg-ocean-700 text-white rounded-lg px-4 py-2 border border-ocean-600 focus:outline-none focus:ring-2 focus:ring-ocean-500"
              required
            />
          </Card>

          <Card className="p-4">
            <label className="block text-sm font-medium mb-2">
              Duration (minutes) *
            </label>
            <input
              type="number"
              min="1"
              value={formData.duration_minutes}
              onChange={(e) => setFormData({ ...formData, duration_minutes: e.target.value })}
              placeholder="30"
              className="w-full bg-ocean-700 text-white rounded-lg px-4 py-2 border border-ocean-600 focus:outline-none focus:ring-2 focus:ring-ocean-500"
              required
            />
          </Card>

          <Card className="p-4">
            <label className="block text-sm font-medium mb-2">
              Calories Burned (optional)
            </label>
            <input
              type="number"
              min="0"
              value={formData.calories_burned}
              onChange={(e) => setFormData({ ...formData, calories_burned: e.target.value })}
              placeholder="250"
              className="w-full bg-ocean-700 text-white rounded-lg px-4 py-2 border border-ocean-600 focus:outline-none focus:ring-2 focus:ring-ocean-500"
            />
          </Card>

          <Card className="p-4">
            <label className="block text-sm font-medium mb-2">
              Average Heart Rate (optional)
            </label>
            <input
              type="number"
              min="0"
              max="220"
              value={formData.avg_heart_rate}
              onChange={(e) => setFormData({ ...formData, avg_heart_rate: e.target.value })}
              placeholder="145"
              className="w-full bg-ocean-700 text-white rounded-lg px-4 py-2 border border-ocean-600 focus:outline-none focus:ring-2 focus:ring-ocean-500"
            />
          </Card>

          <Card className="p-4">
            <label className="block text-sm font-medium mb-2">
              Notes (optional)
            </label>
            <textarea
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              placeholder="How did it feel?"
              rows={3}
              className="w-full bg-ocean-700 text-white rounded-lg px-4 py-2 border border-ocean-600 focus:outline-none focus:ring-2 focus:ring-ocean-500 resize-none"
            />
          </Card>

          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="secondary"
              onClick={() => router.back()}
              className="flex-1"
              disabled={isLoading}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              isLoading={isLoading}
              className="flex-1"
            >
              Log Activity
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
