export interface User {
  id: string
  email: string
  name: string
  timezone: string
  unit_system: 'metric' | 'imperial'
  onboarding_completed: boolean
  age?: number
  sex?: 'male' | 'female' | 'other'
  height_cm?: number
  activity_level?: 'sedentary' | 'lightly_active' | 'moderately_active' | 'very_active' | 'extremely_active'
  dietary_preferences?: {
    vegetarian?: boolean
    vegan?: boolean
    gluten_free?: boolean
    dairy_free?: boolean
    allergies?: string[]
  }
  created_at: string
  updated_at: string
}

export interface Food {
  id: string
  name: string
  brand?: string
  food_type: 'ingredient' | 'composite' | 'recipe'
  protein_per_100g: number
  carbs_per_100g: number
  fat_per_100g: number
  fiber_per_100g: number
  sugar_per_100g: number
  saturated_fat_per_100g: number
  sodium_per_100g: number
  cholesterol_per_100g: number
  calories_per_100g: number
  source: 'usda' | 'system' | 'user_generated' | 'ai_generated'
  visibility: 'private' | 'public' | 'pending_review'
  serving_conversions?: FoodServingConversion[]
}

export interface FoodServingConversion {
  id: string
  unit_id: string
  unit_name: string
  grams_per_unit: number
  unit_description?: string
  is_default: boolean
}

export interface FoodItem {
  food_id: string
  food_name: string
  brand?: string
  quantity: number
  unit_id: string
  unit_name: string
  total_grams: number
  protein: number
  carbs: number
  fat: number
  fiber: number
  calories: number
}

export interface Meal {
  id: string
  user_id: string
  meal_type: 'breakfast' | 'lunch' | 'dinner' | 'snack' | 'pre_workout' | 'post_workout' | 'other'
  logged_at: string
  is_template: boolean
  template_name?: string
  confirmation_status: 'pending' | 'confirmed'
  food_items: FoodItem[]
  created_at: string
  updated_at: string
}

export interface ParsedMeal {
  meal_type: string
  logged_at: string
  food_items: FoodItem[]
  confidence: number
  raw_input: string
}

export interface Activity {
  id: string
  user_id: string
  activity_type: string
  start_time: string
  duration_seconds: number
  calories_burned?: number
  avg_heart_rate?: number
  source: string
  metadata?: Record<string, any>
  timeseries_data?: Record<string, any>
  notes?: string
  created_at: string
  updated_at: string
}

export interface Exercise {
  id: string
  name: string
  category?: string
  muscle_group?: string
  equipment?: string
  is_custom: boolean
}

export interface Workout {
  id: string
  user_id: string
  name?: string
  started_at: string
  ended_at?: string
  notes?: string
  exercises: WorkoutExercise[]
  created_at: string
  updated_at: string
}

export interface WorkoutExercise {
  id: string
  workout_id: string
  exercise_id: string
  exercise_name: string
  exercise_order: number
  sets: WorkoutSet[]
}

export interface WorkoutSet {
  id: string
  workout_exercise_id: string
  set_number: number
  reps: number
  weight: number
  rpe?: number
  rest_seconds?: number
  estimated_1rm?: number
}

export interface Metric {
  id: string
  user_id: string
  metric_type: string
  value: number
  unit: string
  recorded_at: string
  created_at: string
}

export interface Goal {
  id: string
  user_id: string
  goal_type: string
  target_value: number
  target_date: string
  start_value: number
  start_date: string
  status: 'active' | 'completed' | 'abandoned'
  created_at: string
  updated_at: string
}

export interface DailySummary {
  date: string
  total_calories: number
  total_protein: number
  total_carbs: number
  total_fat: number
  total_fiber: number
  total_activity_calories: number
  total_workout_volume: number
  weight?: number
}

export interface ChatMessage {
  id: string
  conversation_id: string
  role: 'user' | 'assistant' | 'system'
  content: string
  tool_calls?: any[]
  created_at: string
}

export interface ChatResponse {
  reply: string
  conversation_id: string
  actions?: ChatAction[]
}

export interface ChatAction {
  type: 'meal_logged' | 'weight_updated' | 'workout_logged' | 'goal_created'
  data: any
  message: string
}

