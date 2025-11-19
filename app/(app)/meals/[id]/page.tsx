'use client'

import { useRouter, useParams } from 'next/navigation'
import { useGetMealByIdQuery, useDeleteMealMutation, useUpdateMealMutation } from '@/store/api/mealsApi'
import { Card } from '@/components/atoms/Card'
import { Button } from '@/components/atoms/Button'
import { ErrorState } from '@/components/molecules/ErrorState'
import { ArrowLeftIcon, TrashIcon, PencilIcon } from '@heroicons/react/24/outline'
import { toast } from 'sonner'

function DetailSkeleton() {
  return (
    <div className="p-6 pb-24 animate-pulse">
      <div className="h-8 bg-ocean-700 rounded w-48 mb-6" />
      <Card className="p-4 mb-4">
        <div className="h-5 bg-ocean-700 rounded w-32 mb-2" />
        <div className="h-4 bg-ocean-700 rounded w-40" />
      </Card>
      <div className="space-y-3">
        {[1, 2, 3].map((i) => (
          <Card key={i} className="p-4">
            <div className="h-5 bg-ocean-700 rounded w-full mb-2" />
            <div className="h-4 bg-ocean-700 rounded w-3/4" />
          </Card>
        ))}
      </div>
    </div>
  )
}

export default function MealDetailPage() {
  const router = useRouter()
  const params = useParams()
  const mealId = params.id as string

  const { data: meal, isLoading, error } = useGetMealByIdQuery(mealId)
  const [deleteMeal, { isLoading: isDeleting }] = useDeleteMealMutation()
  const [updateMeal, { isLoading: isUpdating }] = useUpdateMealMutation()

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this meal?')) return

    try {
      await deleteMeal(mealId).unwrap()
      toast.success('Meal deleted successfully')
      router.push('/meals')
    } catch (err) {
      toast.error('Failed to delete meal')
    }
  }

  if (isLoading) return <DetailSkeleton />

  if (error || !meal) {
    return (
      <div className="p-6">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => router.back()}
          leftIcon={<ArrowLeftIcon className="w-5 h-5" />}
          className="mb-6"
        >
          Back
        </Button>
        <ErrorState message="Failed to load meal details" />
      </div>
    )
  }

  const totalCalories = meal.food_items.reduce((sum: number, item: any) => sum + item.calories, 0)
  const totalProtein = meal.food_items.reduce((sum: number, item: any) => sum + item.protein, 0)
  const totalCarbs = meal.food_items.reduce((sum: number, item: any) => sum + item.carbs, 0)
  const totalFat = meal.food_items.reduce((sum: number, item: any) => sum + item.fat, 0)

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
        <div className="flex gap-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={handleDelete}
            isLoading={isDeleting}
            leftIcon={<TrashIcon className="w-5 h-5" />}
          >
            Delete
          </Button>
        </div>
      </header>

      <div className="px-6">
        <h1 className="text-2xl font-bold mb-6 capitalize">
          {meal.meal_type.replace('_', ' ')}
        </h1>

        <Card className="p-4 mb-6">
          <p className="text-sm text-ocean-400 mb-1">Logged at</p>
          <p className="text-lg font-medium">
            {new Date(meal.logged_at).toLocaleString('en-US', {
              weekday: 'long',
              month: 'long',
              day: 'numeric',
              hour: 'numeric',
              minute: '2-digit'
            })}
          </p>
          {meal.confirmation_status === 'pending' && (
            <p className="text-sm text-yellow-500 mt-2">Pending confirmation</p>
          )}
        </Card>

        <h2 className="text-lg font-semibold mb-3">Food Items</h2>
        <div className="space-y-3 mb-6">
          {meal.food_items.map((item: any, i: number) => (
            <Card key={i} className="p-4">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="font-medium">{item.food_name}</h3>
                  {item.brand && (
                    <p className="text-sm text-ocean-400">{item.brand}</p>
                  )}
                </div>
                <p className="text-sm text-ocean-300">
                  {item.quantity} {item.unit_name}
                </p>
              </div>
              <div className="grid grid-cols-2 gap-2 text-sm text-ocean-300">
                <div>
                  <span className="text-ocean-400">Calories:</span>{' '}
                  {Math.round(item.calories)}
                </div>
                <div>
                  <span className="text-ocean-400">Protein:</span>{' '}
                  {Math.round(item.protein)}g
                </div>
                <div>
                  <span className="text-ocean-400">Carbs:</span>{' '}
                  {Math.round(item.carbs)}g
                </div>
                <div>
                  <span className="text-ocean-400">Fat:</span>{' '}
                  {Math.round(item.fat)}g
                </div>
              </div>
            </Card>
          ))}
        </div>

        <Card className="p-4 bg-ocean-700">
          <h3 className="text-lg font-semibold mb-3">Total Nutrition</h3>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <p className="text-sm text-ocean-400">Calories</p>
              <p className="text-xl font-bold">{Math.round(totalCalories)}</p>
            </div>
            <div>
              <p className="text-sm text-ocean-400">Protein</p>
              <p className="text-xl font-bold">{Math.round(totalProtein)}g</p>
            </div>
            <div>
              <p className="text-sm text-ocean-400">Carbs</p>
              <p className="text-xl font-bold">{Math.round(totalCarbs)}g</p>
            </div>
            <div>
              <p className="text-sm text-ocean-400">Fat</p>
              <p className="text-xl font-bold">{Math.round(totalFat)}g</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
