export interface FoodSearchResult {
  id: string
  name?: string
  brand?: string
  calories_per_100g: number
  protein_per_100g: number
  carbs_per_100g: number
  fat_per_100g: number
}

export interface CommonFood extends FoodSearchResult {
  category?: string
}

export interface CustomFood {
  user_id?: string
  created_at?: string
  id?: string
  name?: string
  brand?: string
  serving_size_g?: number
  calories_per_serving?: number
  protein_per_serving?: number
  carbs_per_serving?: number
  fat_per_serving?: number
  calories?: number
  protein_g?: number
  carbs_g?: number
  fat_g?: number
}

export interface ManualMealItem {
  id?: string
  food_id?: string
  name?: string
  is_custom?: boolean
  brand?: string
  quantity: number
  unit: string
  grams: number
  food_name?: string
  calories: number
  protein_g: number
  carbs_g: number
  fat_g: number
}

export interface MealTotals {
  calories: number
  protein_g: number
  carbs_g: number
  fat_g: number
}

export type { Food, FoodItem, FoodServingConversion } from './models'
