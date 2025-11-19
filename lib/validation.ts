import { z } from 'zod'

export const loginSchema = z.object({
  email: z.string().email('Invalid email'),
  password: z.string().min(8, 'Password must be 8+ characters'),
})

export const registerSchema = z.object({
  email: z.string().email('Invalid email'),
  password: z.string().min(8, 'Password must be 8+ characters'),
  name: z.string().min(2, 'Name must be at least 2 characters'),
})

export const mealSchema = z.object({
  meal_type: z.enum(['breakfast', 'lunch', 'dinner', 'snack', 'pre_workout', 'post_workout', 'other']),
  logged_at: z.string().datetime(),
  food_items: z.array(
    z.object({
      food_id: z.string().uuid(),
      quantity: z.number().positive(),
      unit_id: z.string().uuid(),
    })
  ).min(1, 'Add at least one food'),
})

export const goalSchema = z.object({
  goal_type: z.enum(['weight_loss', 'weight_gain', 'muscle_gain', 'endurance']),
  target_value: z.number().positive(),
  target_date: z.string(),
})
