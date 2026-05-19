import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from './context/AuthContext'

export default function ProtectedRoute({ children }) {
  const { user, loading, firebaseReady } = useAuth()
  const location = useLocation()

  if (!firebaseReady) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  if (loading) {
    return (
      <div className="route-loading" role="status" aria-live="polite">
        <span className="route-loading__spinner" aria-hidden />
        <span>Checking session…</span>
      </div>
    )
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  return children
}
