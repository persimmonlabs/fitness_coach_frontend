import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { Goal } from '@/types/models'

export const goalsApi = createApi({
  reducerPath: 'goalsApi',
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
  tagTypes: ['Goal'],
  endpoints: (builder) => ({
    getGoals: builder.query<Goal[], { status?: string }>({
      query: ({ status }) => ({
        url: '/goals',
        params: status ? { status } : {},
      }),
      providesTags: ['Goal'],
    }),
    getGoalById: builder.query<Goal, string>({
      query: (id) => `/goals/${id}`,
      providesTags: (result, error, id) => [{ type: 'Goal', id }],
    }),
    createGoal: builder.mutation<Goal, Partial<Goal>>({
      query: (body) => ({
        url: '/goals',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Goal'],
    }),
    updateGoal: builder.mutation<Goal, { id: string; data: Partial<Goal> }>({
      query: ({ id, data }) => ({
        url: `/goals/${id}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['Goal'],
    }),
    deleteGoal: builder.mutation<void, string>({
      query: (id) => ({
        url: `/goals/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Goal'],
    }),
  }),
})

export const {
  useGetGoalsQuery,
  useGetGoalByIdQuery,
  useCreateGoalMutation,
  useUpdateGoalMutation,
  useDeleteGoalMutation,
} = goalsApi
