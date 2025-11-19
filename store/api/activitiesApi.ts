import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { Activity } from '@/types/models'

export const activitiesApi = createApi({
  reducerPath: 'activitiesApi',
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
  tagTypes: ['Activity'],
  endpoints: (builder) => ({
    getActivities: builder.query<Activity[], { date?: string; start?: string; end?: string; limit?: number }>({
      query: ({ date, start, end, limit }) => ({
        url: '/activities',
        params: { date, start, end, limit },
      }),
      providesTags: ['Activity'],
    }),
    getActivityById: builder.query<Activity, string>({
      query: (id) => `/activities/${id}`,
      providesTags: (result, error, id) => [{ type: 'Activity', id }],
    }),
    createActivity: builder.mutation<Activity, Partial<Activity>>({
      query: (body) => ({
        url: '/activities',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Activity'],
    }),
    updateActivity: builder.mutation<Activity, { id: string; data: Partial<Activity> }>({
      query: ({ id, data }) => ({
        url: `/activities/${id}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: (result, error, { id }) => [{ type: 'Activity', id }, 'Activity'],
    }),
    deleteActivity: builder.mutation<void, string>({
      query: (id) => ({
        url: `/activities/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Activity'],
    }),
    syncActivities: builder.mutation<{ synced: number }, void>({
      query: () => ({
        url: '/activities/sync',
        method: 'POST',
      }),
      invalidatesTags: ['Activity'],
    }),
  }),
})

export const {
  useGetActivitiesQuery,
  useGetActivityByIdQuery,
  useCreateActivityMutation,
  useUpdateActivityMutation,
  useDeleteActivityMutation,
  useSyncActivitiesMutation,
} = activitiesApi
