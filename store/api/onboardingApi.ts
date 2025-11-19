import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { User, Goal } from '@/types/models'

interface CompleteOnboardingRequest {
  age: number
  sex: string
  height_cm: number
  current_weight: number
  activity_level: string
  goal_type?: string
  target_weight?: number
  target_date?: string
  unit_system: string
  timezone: string
  dietary_preferences?: Record<string, any>
}

interface CompleteOnboardingResponse {
  user: User
  goal?: Goal
}

export const onboardingApi = createApi({
  reducerPath: 'onboardingApi',
  baseQuery: fetchBaseQuery({
    baseUrl: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api/v1',
    prepareHeaders: (headers) => {
      if (typeof window !== 'undefined') {
        const token = localStorage.getItem('jwt_token')
        if (token) {
          headers.set('authorization', `Bearer ${token}`)
        }
      }
      return headers
    },
  }),
  tagTypes: ['User', 'Goals', 'Metrics'],
  endpoints: (builder) => ({
    completeOnboarding: builder.mutation<CompleteOnboardingResponse, CompleteOnboardingRequest>({
      query: (body) => ({
        url: '/onboarding/complete',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['User', 'Goals', 'Metrics'],
    }),
  }),
})

export const { useCompleteOnboardingMutation } = onboardingApi

