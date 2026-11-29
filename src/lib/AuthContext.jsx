// AuthContext.jsx: one place that knows "who is logged in" for the whole site.
import { createContext, useContext, useEffect, useState } from 'react'
import { supabase } from './supabaseClient'

const AuthContext = createContext(null)

// Reads the logged-in person's own profile row. The database rules (RLS) return only their row.
async function loadProfile(userId) {
  const { data } = await supabase
    .from('profiles')
    .select('full_name, phone, university_name, participant_type, role')
    .eq('id', userId)
    .maybeSingle()
  return data
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null)
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true) // true until we know if someone is logged in

  // 1. Find out who is logged in, then keep listening for login and logout.
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setLoading(false)
    })
    const { data } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession)
    })
    return () => data.subscription.unsubscribe()
  }, [])

  // 2. When someone is logged in, load their profile.
  const userId = session?.user?.id
  useEffect(() => {
    if (!userId) {
      setProfile(null)
      return
    }
    let cancelled = false
    loadProfile(userId).then((data) => {
      if (!cancelled) setProfile(data)
    })
    return () => {
      cancelled = true
    }
  }, [userId])

  const value = {
    user: session?.user ?? null,
    profile,
    loading,
    signOut: () => supabase.auth.signOut(),
    // Call this after saving the profile, so the navbar shows the new name
    refreshProfile: async () => {
      if (userId) setProfile(await loadProfile(userId))
    },
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

// Any page can call useAuth() to get { user, profile, loading, signOut, refreshProfile }
export function useAuth() {
  return useContext(AuthContext)
}