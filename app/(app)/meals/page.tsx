'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useGetMealsQuery, useDeleteMealMutation } from '@/store/api/mealsApi'
import { Card } from '@/components/atoms/Card'
import { Button } from '@/components/atoms/Button'
import { ErrorState } from '@/components/molecules/ErrorState'
import { PlusIcon, TrashIcon } from '@heroicons/react/24/outline'
import { toast } from 'sonner'
import type { Meal } from '@/types/models'

function MealCard({ meal, onDelete }: { meal: Meal; onDelete: (id: string) => void }) {
  const router = useRouter()
  const totalCalories = meal.food_items.reduce((sum, item) => sum + item.calories, 0)
  const totalProtein = meal.food_items.reduce((sum, item) => sum + item.protein, 0)

  return (
    <Card
      className="p-4 cursor-pointer hover:bg-ocean-700 transition-colors"
      onClick={() => router.push(`/meals/${meal.id}`)}
    >
      <div className="flex items-start justify-between mb-2">
        <div>
          <p className="font-semibold capitalize">{meal.meal_type.replace('_', ' ')}</p>
          <p className="text-sm text-ocean-400">
            {new Date(meal.logged_at).toLocaleString('en-US', {
              month: 'short',
              day: 'numeric',
              hour: 'numeric',
              minute: '2-digit'
            })}
          </p>
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation()
            onDelete(meal.id)
          }}
          className="p-2 hover:bg-ocean-600 rounded-lg transition-colors"
        >
          <TrashIcon className="w-5 h-5 text-ocean-400" />
        </button>
      </div>

      <div className="space-y-1 mb-3">
        {meal.food_items.slice(0, 3).map((item, i) => (
          <p key={i} className="text-sm text-ocean-300">
            {item.quantity} {item.unit_name} {item.food_name}
          </p>
        ))}
        {meal.food_items.length > 3 && (
          <p className="text-sm text-ocean-400">
            +{meal.food_items.length - 3} more items
          </p>
        )}
      </div>

      <div className="flex gap-4 text-sm">
        <span className="text-ocean-300">
          {Math.round(totalCalories)} cal
        </span>
        <span className="text-ocean-300">
          {Math.round(totalProtein)}g protein
        </span>
      </div>
    </Card>
  )
}

function MealSkeleton() {
  return (
    <Card className="p-4 animate-pulse">
      <div className="h-5 bg-ocean-700 rounded w-24 mb-2" />
      <div className="h-4 bg-ocean-700 rounded w-32 mb-3" />
      <div className="space-y-2 mb-3">
        <div className="h-4 bg-ocean-700 rounded w-full" />
        <div className="h-4 bg-ocean-700 rounded w-3/4" />
      </div>
      <div className="h-4 bg-ocean-700 rounded w-40" />
    </Card>
  )
}

export default function MealsPage() {
  const router = useRouter()
  const [selectedDate, setSelectedDate] = useState<string>(
    new Date().toISOString().split('T')[0]
  )

  const { data: meals, isLoading, error } = useGetMealsQuery({ date: selectedDate })
  const [deleteMeal, { isLoading: isDeleting }] = useDeleteMealMutation()

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this meal?')) return

    try {
      await deleteMeal(id).unwrap()
      toast.success('Meal deleted successfully')
    } catch (err) {
      toast.error('Failed to delete meal')
    }
  }

  return (
    <div className="pb-24">
      <header className="p-6 flex items-center justify-between sticky top-0 bg-ocean-900 z-10">
        <h1 className="text-2xl font-bold">Meals</h1>
        <Button
          size="sm"
          onClick={() => router.push('/log')}
          leftIcon={<PlusIcon className="w-5 h-5" />}
        >
          Log Meal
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

        {isLoading && (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <MealSkeleton key={i} />
            ))}
          </div>
        )}

        {error && (
          <ErrorState message="Failed to load meals" />
        )}

        {!isLoading && !error && meals && (
          <>
            {meals.length === 0 ? (
              <Card className="p-8 text-center">
                <p className="text-ocean-400 mb-4">No meals logged for this day</p>
                <Button onClick={() => router.push('/log')}>
                  Log Your First Meal
                </Button>
              </Card>
            ) : (
              <div className="space-y-3">
                {meals.map((meal) => (
                  <MealCard key={meal.id} meal={meal} onDelete={handleDelete} />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
