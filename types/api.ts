import type { User, Meal, Activity, Goal, Metric, DailySummary } from './models'

export interface DailyAnalytics {
  date: string
  calories_consumed: number
  calories_target: number
  calories_remaining: number
  protein_consumed: number
  protein_target: number
  carbs_consumed: number
  carbs_target: number
  fat_consumed: number
  fat_target: number
  meals: Meal[]
  activities: Activity[]
}

export interface WeeklySummary {
  days: DailyAnalytics[]
  average_calories: number
  total_workouts: number
}
