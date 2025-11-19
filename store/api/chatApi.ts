import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { ChatMessage, ChatResponse } from '@/types/models'

export const chatApi = createApi({
  reducerPath: 'chatApi',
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
  tagTypes: ['Chat', 'Meals', 'Activities', 'Metrics', 'Goals'],
  endpoints: (builder) => ({
    sendMessage: builder.mutation<ChatResponse, { message: string; conversation_id?: string }>({
      query: (body) => ({
        url: '/chat/message',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Chat', 'Meals', 'Activities', 'Metrics', 'Goals'],
    }),
    getChatHistory: builder.query<ChatMessage[], { limit?: number }>({
      query: ({ limit = 50 }) => ({
        url: '/chat/history',
        params: { limit },
      }),
      providesTags: ['Chat'],
    }),
  }),
})

export const { useSendMessageMutation, useGetChatHistoryQuery } = chatApi

