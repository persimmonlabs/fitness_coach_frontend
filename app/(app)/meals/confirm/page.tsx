'use client'

import { useState, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { useConfirmMealMutation } from '@/store/api/mealsApi'
import type { ParsedMeal } from '@/types/models'
import { Button } from '@/components/atoms/Button'
import { Card } from '@/components/atoms/Card'
import { ArrowLeftIcon } from '@heroicons/react/24/outline'
import { toast } from 'sonner'

export default function ConfirmMealPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [parsedMeal, setParsedMeal] = useState<ParsedMeal | null>(null)
  const [confirmMeal, { isLoading }] = useConfirmMealMutation()

  useEffect(() => {
    // Get parsed meal from query params or session storage
    const mealData = sessionStorage.getItem('parsed_meal')
    if (mealData) {
      try {
        setParsedMeal(JSON.parse(mealData))
      } catch (err) {
        console.error('Failed to parse meal data:', err)
        toast.error('Invalid meal data')
        router.push('/home')
      }
    } else {
      toast.error('No meal data found')
      router.push('/home')
    }
  }, [router])

  const handleConfirm = async () => {
    if (!parsedMeal) return

    try {
      await confirmMeal({ id: 'temp', items: parsedMeal.food_items }).unwrap()
      toast.success('Meal logged successfully!')
      sessionStorage.removeItem('parsed_meal')
      router.push('/home')
    } catch (err) {
      toast.error('Failed to log meal')
    }
  }

  const handleCancel = () => {
    sessionStorage.removeItem('parsed_meal')
    router.back()
  }

  if (!parsedMeal) {
    return (
      <div className="p-6 pb-24">
        <div className="h-screen flex items-center justify-center">
          <div className="animate-pulse text-ocean-400">Loading meal data...</div>
        </div>
      </div>
    )
  }

  const totalCalories = parsedMeal.food_items.reduce((sum, item) => sum + item.calories, 0)
  const totalProtein = parsedMeal.food_items.reduce((sum, item) => sum + item.protein, 0)
  const totalCarbs = parsedMeal.food_items.reduce((sum, item) => sum + item.carbs, 0)
  const totalFat = parsedMeal.food_items.reduce((sum, item) => sum + item.fat, 0)

  return (
    <div className="pb-24">
      <header className="p-6 flex items-center justify-between sticky top-0 bg-ocean-900 z-10">
        <Button
          variant="ghost"
          size="sm"
          onClick={handleCancel}
          leftIcon={<ArrowLeftIcon className="w-5 h-5" />}
        >
          Back
        </Button>
      </header>

      <div className="px-6">
        <h1 className="text-2xl font-bold mb-2">Confirm Meal</h1>
        <p className="text-ocean-400 mb-6">Review and confirm your meal details</p>

        <Card className="p-4 mb-4">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-ocean-400 mb-1">Meal Type</p>
              <p className="font-semibold capitalize">{parsedMeal.meal_type.replace('_', ' ')}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-ocean-400 mb-1">Time</p>
              <p className="text-sm text-ocean-300">
                {new Date(parsedMeal.logged_at).toLocaleString('en-US', {
                  hour: 'numeric',
                  minute: '2-digit'
                })}
              </p>
            </div>
          </div>
          {parsedMeal.confidence && (
            <div className="mt-3 pt-3 border-t border-ocean-700">
              <p className="text-xs text-ocean-400">
                Confidence: {Math.round(parsedMeal.confidence * 100)}%
              </p>
            </div>
          )}
        </Card>

        <h2 className="text-lg font-semibold mb-3">Food Items</h2>
        <div className="space-y-3 mb-6">
          {parsedMeal.food_items.map((item, i) => (
            <Card key={i} className="p-4">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-medium">{item.food_name}</h3>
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

        <Card className="p-4 mb-6 bg-ocean-700">
          <p className="text-lg font-semibold mb-3">Total Nutrition</p>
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

        <div className="flex gap-3 fixed bottom-20 left-0 right-0 p-6 bg-ocean-900">
          <Button
            variant="secondary"
            onClick={handleCancel}
            className="flex-1"
            disabled={isLoading}
          >
            Cancel
          </Button>
          <Button
            onClick={handleConfirm}
            isLoading={isLoading}
            className="flex-1"
          >
            Confirm & Log
          </Button>
        </div>
      </div>
    </div>
  )
}
