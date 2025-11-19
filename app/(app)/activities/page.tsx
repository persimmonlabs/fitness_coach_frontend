'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useGetActivitiesQuery, useDeleteActivityMutation } from '@/store/api/activitiesApi'
import { Card } from '@/components/atoms/Card'
import { Button } from '@/components/atoms/Button'
import { ErrorState } from '@/components/molecules/ErrorState'
import { PlusIcon, TrashIcon, FireIcon, ClockIcon, HeartIcon } from '@heroicons/react/24/outline'
import { toast } from 'sonner'
import type { Activity } from '@/types/models'

function ActivityCard({ activity, onDelete }: { activity: Activity; onDelete: (id: string) => void }) {
  const durationMinutes = Math.round(activity.duration_seconds / 60)
  const hours = Math.floor(durationMinutes / 60)
  const minutes = durationMinutes % 60

  return (
    <Card className="p-4">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h3 className="font-semibold capitalize">{activity.activity_type.replace('_', ' ')}</h3>
          <p className="text-sm text-ocean-400">
            {new Date(activity.start_time).toLocaleString('en-US', {
              month: 'short',
              day: 'numeric',
              hour: 'numeric',
              minute: '2-digit'
            })}
          </p>
          {activity.notes && (
            <p className="text-sm text-ocean-300 mt-2">{activity.notes}</p>
          )}
        </div>
        <button
          onClick={() => onDelete(activity.id)}
          className="p-2 hover:bg-ocean-600 rounded-lg transition-colors"
        >
          <TrashIcon className="w-5 h-5 text-ocean-400" />
        </button>
      </div>

      <div className="flex gap-4 text-sm">
        <div className="flex items-center gap-1 text-ocean-300">
          <ClockIcon className="w-4 h-4" />
          {hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`}
        </div>
        {activity.calories_burned && (
          <div className="flex items-center gap-1 text-ocean-300">
            <FireIcon className="w-4 h-4" />
            {Math.round(activity.calories_burned)} cal
          </div>
        )}
        {activity.avg_heart_rate && (
          <div className="flex items-center gap-1 text-ocean-300">
            <HeartIcon className="w-4 h-4" />
            {Math.round(activity.avg_heart_rate)} bpm
          </div>
        )}
      </div>

      {activity.source !== 'manual' && (
        <p className="text-xs text-ocean-400 mt-2 capitalize">
          Source: {activity.source}
        </p>
      )}
    </Card>
  )
}

function ActivitySkeleton() {
  return (
    <Card className="p-4 animate-pulse">
      <div className="h-5 bg-ocean-700 rounded w-32 mb-2" />
      <div className="h-4 bg-ocean-700 rounded w-40 mb-3" />
      <div className="h-4 bg-ocean-700 rounded w-full" />
    </Card>
  )
}

export default function ActivitiesPage() {
  const router = useRouter()
  const [selectedDate, setSelectedDate] = useState<string>(
    new Date().toISOString().split('T')[0]
  )

  const { data: activities, isLoading, error } = useGetActivitiesQuery({ date: selectedDate })
  const [deleteActivity, { isLoading: isDeleting }] = useDeleteActivityMutation()

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this activity?')) return

    try {
      await deleteActivity(id).unwrap()
      toast.success('Activity deleted successfully')
    } catch (err) {
      toast.error('Failed to delete activity')
    }
  }

  const totalCalories = activities?.reduce((sum, a) => sum + (a.calories_burned || 0), 0) || 0
  const totalDuration = activities?.reduce((sum, a) => sum + a.duration_seconds, 0) || 0
  const totalMinutes = Math.round(totalDuration / 60)

  return (
    <div className="pb-24">
      <header className="p-6 flex items-center justify-between sticky top-0 bg-ocean-900 z-10">
        <h1 className="text-2xl font-bold">Activities</h1>
        <Button
          size="sm"
          onClick={() => router.push('/activities/add')}
          leftIcon={<PlusIcon className="w-5 h-5" />}
        >
          Add Activity
        </Button>
      </header>

      <div className="px-6">
        <div className="mb-6">
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="bg-ocean-800 text-white rounded-lg px-4 py-2 w-full border border-ocean-700 focus:outline-none focus:ring-2 focus:ring-ocean-500"
          />
        </div>

        {!isLoading && !error && activities && activities.length > 0 && (
          <Card className="p-4 mb-6 bg-ocean-700">
            <h3 className="font-semibold mb-3">Daily Summary</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-ocean-400">Total Time</p>
                <p className="text-xl font-bold">
                  {Math.floor(totalMinutes / 60) > 0
                    ? `${Math.floor(totalMinutes / 60)}h ${totalMinutes % 60}m`
                    : `${totalMinutes}m`
                  }
                </p>
              </div>
              <div>
                <p className="text-sm text-ocean-400">Calories Burned</p>
                <p className="text-xl font-bold">{Math.round(totalCalories)}</p>
              </div>
            </div>
          </Card>
        )}

        {isLoading && (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <ActivitySkeleton key={i} />
            ))}
          </div>
        )}

        {error && (
          <ErrorState message="Failed to load activities" />
        )}

        {!isLoading && !error && activities && (
          <>
            {activities.length === 0 ? (
              <Card className="p-8 text-center">
                <p className="text-ocean-400 mb-4">No activities logged for this day</p>
                <Button onClick={() => router.push('/activities/add')}>
                  Log Your First Activity
                </Button>
              </Card>
            ) : (
              <div className="space-y-3">
                {activities.map((activity) => (
                  <ActivityCard
                    key={activity.id}
                    activity={activity}
                    onDelete={handleDelete}
                  />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
