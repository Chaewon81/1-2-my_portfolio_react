import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth.js'
import { useLanguage } from '../hooks/useLanguage.js'
import { LoadingState } from './states/LoadingState.jsx'

export function RequireAuth() {
  const { user, loading } = useAuth()
  const { language } = useLanguage()
  const location = useLocation()
  if (loading) return <LoadingState message={language === 'ko' ? '로그인 상태를 확인하는 중…' : 'Checking your login…'} />
  return user ? <Outlet /> : <Navigate to="/login" replace state={{ from: location }} />
}
