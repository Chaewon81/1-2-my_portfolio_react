import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase.js'
import { AuthContext } from './authContext.js'

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null)
  const [loading, setLoading] = useState(Boolean(supabase))

  useEffect(() => {
    if (!supabase) return
    let mounted = true
    supabase.auth.getSession().then(({ data }) => {
      if (mounted) { setSession(data.session); setLoading(false) }
    })
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession)
      setLoading(false)
    })
    return () => { mounted = false; subscription.unsubscribe() }
  }, [])

  const value = {
    session,
    user: session?.user ?? null,
    loading,
    signIn: (email, password) => supabase ? supabase.auth.signInWithPassword({ email, password }) : Promise.resolve({ error: new Error('Supabase environment variables are missing.') }),
    signUp: (email, password) => supabase ? supabase.auth.signUp({ email, password }) : Promise.resolve({ error: new Error('Supabase environment variables are missing.') }),
    signOut: () => supabase ? supabase.auth.signOut() : Promise.resolve({ error: null }),
  }
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
