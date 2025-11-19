import { Meal } from "@/types"
import { MacroPill } from "@/components/atoms/MacroPill"
import { Badge } from "@/components/atoms/Badge"
import { cn } from "@/lib/utils"
import { format } from "date-fns"

interface MealCardProps {
  meal: Meal
  onClick?: () => void
  className?: string
}

export function MealCard({ meal, onClick, className }: MealCardProps) {
  const mealTypeIcons: Record<string, string> = {
    breakfast: '🍳',
    lunch: '🥗',
    dinner: '🍽️',
    snack: '🍎',
  }

  return (
    <div
      onClick={onClick}
      className={cn(
        "bg-ocean-800 rounded-lg p-4 cursor-pointer",
        "transition-all duration-200 hover:bg-ocean-700 hover:scale-[1.01]",
        "border border-ocean-700",
        meal.confirmation_status === 'pending' && "border-amber-500/50",
        className
      )}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-2xl">{mealTypeIcons[meal.meal_type] || '🍽️'}</span>
          <div>
            <h3 className="font-medium capitalize">{meal.meal_type.replace('_', ' ')}</h3>
            <p className="text-sm text-ocean-300">
              {format(new Date(meal.logged_at), 'h:mm a')}
            </p>
          </div>
        </div>
        {meal.confirmation_status === 'pending' && <Badge variant="warning">Draft</Badge>}
      </div>

      <div className="space-y-2">
        {meal.food_items.slice(0, 3).map((item: any, i: number) => (
          <p key={i} className="text-sm text-ocean-200 truncate">
            {item.food_name} - {item.quantity} {item.unit_name}
          </p>
        ))}
        {meal.food_items.length > 3 && (
          <p className="text-xs text-ocean-400">+{meal.food_items.length - 3} more items</p>
        )}
      </div>

      <div className="flex gap-2 mt-4">
        <div className="text-sm">
          {/* Backend-calculated total from database triggers */}
          <span className="font-mono font-semibold">{Math.round(meal.food_items.reduce((sum: number, item: any) => sum + item.calories, 0))}</span>
          <span className="text-ocean-400 ml-1">cal</span>
        </div>
        <div className="text-sm">
          {/* Backend-calculated total from database triggers */}
          <span className="font-mono font-semibold">{Math.round(meal.food_items.reduce((sum: number, item: any) => sum + item.protein, 0))}</span>
          <span className="text-ocean-400 ml-1">g protein</span>
        </div>
      </div>
    </div>
  )
}
