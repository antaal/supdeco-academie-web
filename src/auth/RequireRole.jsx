import { Navigate, Outlet, useLocation } from 'react-router'
import { useAuth } from './useAuth'

/** Garde de route : exige d'être connecté et, si `roles` est donné, l'un d'eux. */
export default function RequireRole({ roles }) {
  const { utilisateur, aRole } = useAuth()
  const location = useLocation()

  if (!utilisateur) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }
  if (roles && !aRole(...roles)) {
    return <Navigate to="/403" replace />
  }
  return <Outlet />
}