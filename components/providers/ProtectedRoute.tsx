'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAppDispatch, useAppSelector } from '@/store'
import { setAuth, setLoading } from '@/store/slices/authSlice'
import { getToken } from '@/lib/auth'
import { useGetCurrentUserQuery } from '@/store/api/userApi'

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const dispatch = useAppDispatch()
  const { isAuthenticated, loading, user } = useAppSelector((state) => state.auth)
  const token = getToken()

  // Fetch user data if we have a token but no user in state
  const { data: userData, isLoading: isUserLoading } = useGetCurrentUserQuery(undefined, {
    skip: !token || !!user,
  })

  useEffect(() => {
    if (!token) {
      router.push('/login')
      return
    }

    if (userData && token) {
      dispatch(setAuth({ user: userData, token }))
    }

    dispatch(setLoading(false))
  }, [token, userData, dispatch, router])

  if (loading || isUserLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-ocean-400" />
      </div>
    )
  }

  if (!isAuthenticated && !token) {
    return null
  }

  return <>{children}</>
}
