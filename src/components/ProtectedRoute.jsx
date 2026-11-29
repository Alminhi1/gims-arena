// ProtectedRoute: wraps a page that needs a login.
// IMPORTANT: this only hides the page for convenience. The REAL protection is the
// database rules (RLS): without a login, Supabase gives no private data anyway.
import { Navigate, useLocation } from 'react-router'
import { useAuth } from '../lib/AuthContext'

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth()
  const location = useLocation()

  // Still finding out if someone is logged in
  if (loading) {
    return <div className="py-5 my-5 text-center text-muted-arena">Loading…</div>
  }

  // Not logged in: go to the login page, and come back here afterwards
  if (!user) {
    const next = encodeURIComponent(location.pathname + location.search)
    return <Navigate to={`/login?next=${next}`} replace />
  }

  return children
}