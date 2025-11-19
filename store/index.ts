import { configureStore } from '@reduxjs/toolkit'
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux'
import authSlice from './slices/authSlice'
import uiSlice from './slices/uiSlice'
import { mealsApi } from './api/mealsApi'
import { analyticsApi } from './api/analyticsApi'
import { userApi } from './api/userApi'
import { weightApi } from './api/weightApi'
import { foodsApi } from './api/foodsApi'
import { chatApi } from './api/chatApi'
import { onboardingApi } from './api/onboardingApi'
import { activitiesApi } from './api/activitiesApi'
import { goalsApi } from './api/goalsApi'
import { authApi } from './api/authApi'

export const store = configureStore({
  reducer: {
    auth: authSlice,
    ui: uiSlice,
    [mealsApi.reducerPath]: mealsApi.reducer,
    [analyticsApi.reducerPath]: analyticsApi.reducer,
    [userApi.reducerPath]: userApi.reducer,
    [weightApi.reducerPath]: weightApi.reducer,
    [foodsApi.reducerPath]: foodsApi.reducer,
    [chatApi.reducerPath]: chatApi.reducer,
    [onboardingApi.reducerPath]: onboardingApi.reducer,
    [activitiesApi.reducerPath]: activitiesApi.reducer,
    [goalsApi.reducerPath]: goalsApi.reducer,
    [authApi.reducerPath]: authApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      mealsApi.middleware,
      analyticsApi.middleware,
      userApi.middleware,
      weightApi.middleware,
      foodsApi.middleware,
      chatApi.middleware,
      onboardingApi.middleware,
      activitiesApi.middleware,
      goalsApi.middleware,
      authApi.middleware
    ),
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

export const useAppDispatch: () => AppDispatch = useDispatch
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector
