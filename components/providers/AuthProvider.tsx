'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAppDispatch } from '@/store'
import { setAuth, setLoading } from '@/store/slices/authSlice'
import { getToken } from '@/lib/auth'
import { useGetCurrentUserQuery } from '@/store/api/userApi'

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const dispatch = useAppDispatch()
  const router = useRouter()
  const token = getToken()

  // Fetch user data if we have a token
  const { data: userData, isLoading } = useGetCurrentUserQuery(undefined, {
    skip: !token,
  })

  useEffect(() => {
    if (token && userData) {
      dispatch(setAuth({ user: userData, token }))
    }
    dispatch(setLoading(isLoading))
  }, [token, userData, isLoading, dispatch])

  return <>{children}</>
}
