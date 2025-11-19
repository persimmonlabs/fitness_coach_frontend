'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useGetGoalsQuery, useDeleteGoalMutation, useUpdateGoalMutation } from '@/store/api/goalsApi'
import { Card } from '@/components/atoms/Card'
import { Button } from '@/components/atoms/Button'
import { ErrorState } from '@/components/molecules/ErrorState'
import { PlusIcon, TrashIcon, CheckCircleIcon, FlagIcon } from '@heroicons/react/24/outline'
import { toast } from 'sonner'
import type { Goal } from '@/types/models'

function GoalCard({ goal, onDelete, onComplete }: {
  goal: Goal
  onDelete: (id: string) => void
  onComplete: (id: string) => void
}) {
  const progressDays = Math.floor(
    (new Date().getTime() - new Date(goal.start_date).getTime()) / (1000 * 60 * 60 * 24)
  )
  const totalDays = Math.floor(
    (new Date(goal.target_date).getTime() - new Date(goal.start_date).getTime()) / (1000 * 60 * 60 * 24)
  )
  const progressPercent = Math.min(100, Math.round((progressDays / totalDays) * 100))
  const daysRemaining = Math.max(0, totalDays - progressDays)

  const isCompleted = goal.status === 'completed'
  const isAbandoned = goal.status === 'abandoned'

  return (
    <Card className={`p-4 ${isAbandoned ? 'opacity-50' : ''}`}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-semibold capitalize">
              {goal.goal_type.replace('_', ' ')} Goal
            </h3>
            {isCompleted && (
              <CheckCircleIcon className="w-5 h-5 text-green-500" />
            )}
          </div>
          <p className="text-sm text-ocean-400">
            Target: {goal.target_value} by {new Date(goal.target_date).toLocaleDateString()}
          </p>
        </div>
        {!isCompleted && !isAbandoned && (
          <button
            onClick={() => onDelete(goal.id)}
            className="p-2 hover:bg-ocean-600 rounded-lg transition-colors"
          >
            <TrashIcon className="w-5 h-5 text-ocean-400" />
          </button>
        )}
      </div>

      {!isCompleted && !isAbandoned && (
        <>
          <div className="mb-3">
            <div className="flex justify-between text-sm mb-1">
              <span className="text-ocean-400">Progress</span>
              <span className="text-ocean-300">{daysRemaining} days remaining</span>
            </div>
            <div className="w-full bg-ocean-700 rounded-full h-2">
              <div
                className="bg-ocean-500 h-2 rounded-full transition-all"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          <Button
            size="sm"
            variant="secondary"
            onClick={() => onComplete(goal.id)}
            className="w-full"
            leftIcon={<CheckCircleIcon className="w-5 h-5" />}
          >
            Mark as Completed
          </Button>
        </>
      )}

      {isCompleted && (
        <div className="flex items-center gap-2 text-green-500 text-sm">
          <CheckCircleIcon className="w-5 h-5" />
          <span>Completed on {new Date(goal.updated_at).toLocaleDateString()}</span>
        </div>
      )}

      {isAbandoned && (
        <p className="text-sm text-ocean-400">Abandoned</p>
      )}
    </Card>
  )
}

function GoalSkeleton() {
  return (
    <Card className="p-4 animate-pulse">
      <div className="h-5 bg-ocean-700 rounded w-32 mb-2" />
      <div className="h-4 bg-ocean-700 rounded w-full mb-3" />
      <div className="h-2 bg-ocean-700 rounded w-full mb-3" />
      <div className="h-9 bg-ocean-700 rounded w-full" />
    </Card>
  )
}

function CreateGoalForm({ onClose }: { onClose: () => void }) {
  const [createGoal, { isLoading }] = useUpdateGoalMutation()
  const [formData, setFormData] = useState({
    goal_type: 'weight_loss',
    target_value: '',
    target_date: '',
    start_value: ''
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      await createGoal({
        id: 'new',
        data: {
          goal_type: formData.goal_type,
          target_value: parseFloat(formData.target_value),
          target_date: formData.target_date,
          start_value: parseFloat(formData.start_value),
          start_date: new Date().toISOString(),
          status: 'active'
        }
      }).unwrap()

      toast.success('Goal created successfully!')
      onClose()
    } catch (err) {
      toast.error('Failed to create goal')
    }
  }

  return (
    <Card className="p-6 mb-6">
      <h3 className="text-lg font-semibold mb-4">Create New Goal</h3>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">Goal Type</label>
          <select
            value={formData.goal_type}
            onChange={(e) => setFormData({ ...formData, goal_type: e.target.value })}
            className="w-full bg-ocean-700 text-white rounded-lg px-4 py-2 border border-ocean-600 focus:outline-none focus:ring-2 focus:ring-ocean-500"
            required
          >
            <option value="weight_loss">Weight Loss</option>
            <option value="weight_gain">Weight Gain</option>
            <option value="muscle_gain">Muscle Gain</option>
            <option value="body_fat">Body Fat %</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Starting Value</label>
          <input
            type="number"
            step="0.1"
            value={formData.start_value}
            onChange={(e) => setFormData({ ...formData, start_value: e.target.value })}
            placeholder="70.0"
            className="w-full bg-ocean-700 text-white rounded-lg px-4 py-2 border border-ocean-600 focus:outline-none focus:ring-2 focus:ring-ocean-500"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Target Value</label>
          <input
            type="number"
            step="0.1"
            value={formData.target_value}
            onChange={(e) => setFormData({ ...formData, target_value: e.target.value })}
            placeholder="65.0"
            className="w-full bg-ocean-700 text-white rounded-lg px-4 py-2 border border-ocean-600 focus:outline-none focus:ring-2 focus:ring-ocean-500"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Target Date</label>
          <input
            type="date"
            value={formData.target_date}
            onChange={(e) => setFormData({ ...formData, target_date: e.target.value })}
            min={new Date().toISOString().split('T')[0]}
            className="w-full bg-ocean-700 text-white rounded-lg px-4 py-2 border border-ocean-600 focus:outline-none focus:ring-2 focus:ring-ocean-500"
            required
          />
        </div>

        <div className="flex gap-3">
          <Button
            type="button"
            variant="secondary"
            onClick={onClose}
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
            Create Goal
          </Button>
        </div>
      </form>
    </Card>
  )
}

export default function GoalsPage() {
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [statusFilter, setStatusFilter] = useState<'active' | 'completed' | 'all'>('active')

  const { data: goals, isLoading, error } = useGetGoalsQuery({
    status: statusFilter === 'all' ? undefined : statusFilter
  })
  const [deleteGoal] = useDeleteGoalMutation()
  const [updateGoal] = useUpdateGoalMutation()

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this goal?')) return

    try {
      await deleteGoal(id).unwrap()
      toast.success('Goal deleted successfully')
    } catch (err) {
      toast.error('Failed to delete goal')
    }
  }

  const handleComplete = async (id: string) => {
    try {
      await updateGoal({ id, data: { status: 'completed' } }).unwrap()
      toast.success('Goal marked as completed!')
    } catch (err) {
      toast.error('Failed to update goal')
    }
  }

  return (
    <div className="pb-24">
      <header className="p-6 flex items-center justify-between sticky top-0 bg-ocean-900 z-10">
        <h1 className="text-2xl font-bold">Goals</h1>
        <Button
          size="sm"
          onClick={() => setShowCreateForm(!showCreateForm)}
          leftIcon={showCreateForm ? undefined : <PlusIcon className="w-5 h-5" />}
        >
          {showCreateForm ? 'Cancel' : 'New Goal'}
        </Button>
      </header>

      <div className="px-6">
        {showCreateForm && (
          <CreateGoalForm onClose={() => setShowCreateForm(false)} />
        )}

        <div className="flex gap-2 mb-6">
          <Button
            size="sm"
            variant={statusFilter === 'active' ? 'primary' : 'secondary'}
            onClick={() => setStatusFilter('active')}
            className="flex-1"
          >
            Active
          </Button>
          <Button
            size="sm"
            variant={statusFilter === 'completed' ? 'primary' : 'secondary'}
            onClick={() => setStatusFilter('completed')}
            className="flex-1"
          >
            Completed
          </Button>
          <Button
            size="sm"
            variant={statusFilter === 'all' ? 'primary' : 'secondary'}
            onClick={() => setStatusFilter('all')}
            className="flex-1"
          >
            All
          </Button>
        </div>

        {isLoading && (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <GoalSkeleton key={i} />
            ))}
          </div>
        )}

        {error && (
          <ErrorState message="Failed to load goals" />
        )}

        {!isLoading && !error && goals && (
          <>
            {goals.length === 0 ? (
              <Card className="p-8 text-center">
                <FlagIcon className="w-12 h-12 mx-auto mb-4 text-ocean-400" />
                <p className="text-ocean-400 mb-4">
                  {statusFilter === 'active'
                    ? 'No active goals yet'
                    : statusFilter === 'completed'
                    ? 'No completed goals'
                    : 'No goals yet'
                  }
                </p>
                {statusFilter === 'active' && (
                  <Button onClick={() => setShowCreateForm(true)}>
                    Create Your First Goal
                  </Button>
                )}
              </Card>
            ) : (
              <div className="space-y-3">
                {goals.map((goal) => (
                  <GoalCard
                    key={goal.id}
                    goal={goal}
                    onDelete={handleDelete}
                    onComplete={handleComplete}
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
