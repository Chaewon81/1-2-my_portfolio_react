import { useEffect, useState } from 'react'
import { supabase, supabaseConfigError } from '../lib/supabase.js'

export function useProjectDetail(id) {
  const [project, setProject] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    async function loadProject() {
      if (!id) {
        setProject(null)
        setLoading(false)
        return
      }
      setLoading(true)
      setError('')
      if (!supabase) {
        setError(supabaseConfigError)
        setLoading(false)
        return
      }
      const { data, error: requestError } = await supabase.from('projects').select('*').eq('id', id).maybeSingle()
      if (!active) return
      if (requestError) setError(requestError.message)
      else setProject(data)
      setLoading(false)
    }
    loadProject()
    return () => { active = false }
  }, [id])

  return { project, loading, error }
}
