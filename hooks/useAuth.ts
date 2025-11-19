import { useAppSelector, useAppDispatch } from '@/store'
import { clearAuth } from '@/store/slices/authSlice'
import { removeToken } from '@/lib/auth'
import { useRouter } from 'next/navigation'

export function useAuth() {
  const dispatch = useAppDispatch()
  const router = useRouter()
  const { user, isAuthenticated, loading } = useAppSelector((state) => state.auth)

  const logout = () => {
    removeToken()
    dispatch(clearAuth())
    router.push('/login')
  }

  return {
    user,
    isAuthenticated,
    loading,
    logout,
  }
}
