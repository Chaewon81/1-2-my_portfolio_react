import { useCallback, useEffect, useState } from 'react'
import { supabase, supabaseConfigError } from '../lib/supabase.js'
import { useAuth } from './useAuth.js'

export function useProjects({ autoLoad = true } = {}) {
  const { user } = useAuth()
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const refresh = useCallback(async (showLoading = true) => {
    if (showLoading) setLoading(true)
    if (!supabase) {
      await Promise.resolve()
      setError(supabaseConfigError)
      setLoading(false)
      return
    }
    try {
      const { data, error: requestError } = await supabase
        .from('projects')
        .select('*')
        .order('created_at', { ascending: false })
      if (requestError) setError(requestError.message)
      else {
        setProjects(data ?? [])
        setError('')
      }
    } catch (requestError) {
      setError(requestError.message || 'The request failed.')
    } finally {
      setLoading(false)
    }
  }, [])

  // The effect starts an async request; state updates happen after its promise settles.
  // oxlint-disable-next-line react/set-state-in-effect
  useEffect(() => { if (autoLoad) refresh(false) }, [autoLoad, refresh])

  const createProject = async (project) => {
    if (!supabase) throw new Error(supabaseConfigError)
    if (!user) throw new Error('Please sign in to add a project.')
    const { data, error: requestError } = await supabase.from('projects').insert({ ...project, user_id: user.id }).select().single()
    if (requestError) throw requestError
    return data
  }

  const updateProject = async (id, project) => {
    if (!supabase) throw new Error(supabaseConfigError)
    const { data, error: requestError } = await supabase.from('projects').update(project).eq('id', id).select().single()
    if (requestError) throw requestError
    return data
  }

  const deleteProject = async (id) => {
    if (!supabase) throw new Error(supabaseConfigError)
    const { error: requestError } = await supabase.from('projects').delete().eq('id', id)
    if (requestError) throw requestError
    setProjects((current) => current.filter((project) => project.id !== id))
  }

  return { projects, loading, error, refresh, createProject, updateProject, deleteProject }
}
