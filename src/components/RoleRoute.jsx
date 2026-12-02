// RoleRoute: lets in only people whose role is in the `roles` list.
// IMPORTANT: this only hides the page for convenience. The REAL lock is the database (RLS).
import { Navigate, useLocation } from 'react-router'
import { useAuth } from '../lib/AuthContext'

export default function RoleRoute({ roles, children }) {
  const { user, profile, loading } = useAuth()
  const location = useLocation()

  // Still finding out who is logged in and what their role is
  if (loading || (user && !profile)) {
    return <div className="py-5 my-5 text-center text-muted-arena">Loading…</div>
  }
  // Not logged in: go to login, then come back here
  if (!user) {
    return <Navigate to={`/login?next=${encodeURIComponent(location.pathname + location.search)}`} replace />
  }
  // Logged in but the wrong role: back to the home page
  if (!roles.includes(profile.role)) {
    return <Navigate to="/" replace />
  }
  return children
}