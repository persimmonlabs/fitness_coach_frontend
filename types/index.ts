export * from './models'
export * from './api'
export * from './foods'

// Weight tracking types
export interface WeightEntry {
  id: string
  user_id: string
  weight_kg: number
  recorded_at: string
  measured_at: string
  notes?: string
  created_at: string
}

export interface WeightStats {
  current_weight: number
  starting_weight: number
  change: number
  entries_count: number
  weight_7day_avg: number
  weight_30day_avg: number
  total_change: number
}

// Analytics types
export interface WeeklyAnalytics {
  daily_data: DailyData[]
  average_calories: number
  total_workouts: number
  average_deficit: number
  target_deficit: number
}

export interface DailyData {
  date: string
  calories_consumed: number
  calories_target: number
  on_track: boolean
  deficit: number
}

// Meal types
export interface MealItem {
  description: string
  grams: number
  food_name: string
  quantity: number
  unit_name: string
  calories: number
  protein: number
  protein_g: number
  carbs: number
  carbs_g: number
  fat: number
  fat_g: number
}
