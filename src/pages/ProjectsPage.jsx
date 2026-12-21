import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useProjects } from '../hooks/useProjects.js'
import { ProjectList } from '../components/ProjectList.jsx'
import { LoadingState } from '../components/states/LoadingState.jsx'
import { ErrorState } from '../components/states/ErrorState.jsx'
import { useLanguage } from '../hooks/useLanguage.js'

export function ProjectsPage() {
  const { t } = useLanguage()
  const { projects, loading, error, refresh } = useProjects()
  const [filter, setFilter] = useState(null)
  const kinds = [{ value: null, label: t('filterAll') }, ...new Set(projects.map((project) => project.kind)).values()].map((item) => typeof item === 'string' ? { value: item, label: item === 'Professional experience' ? t('kindProfessional') : item === 'Work improvement' ? t('kindImprovement') : t('kindLearning') } : item)
  const visibleProjects = filter === null ? projects : projects.filter((project) => project.kind === filter)

  return <>
    <div className="page-intro"><p className="eyebrow">{t('projectsEyebrow')}</p><h1>{t('projectsTitle')}</h1><p className="lead">{t('projectsLead')}</p><Link className="button button-primary" to="/projects/new">{t('addProject')}</Link></div>
    {!loading && !error && projects.length > 0 && <div className="filter-row" aria-label="Filter projects">{kinds.map((kind) => <button key={kind.value ?? 'all'} type="button" className={`filter-button ${filter === kind.value ? 'is-active' : ''}`} aria-pressed={filter === kind.value} onClick={() => setFilter(kind.value)}>{kind.label}</button>)}</div>}
    {loading ? <LoadingState message={t('loadingProjects')} /> : error ? <ErrorState message={`${t('couldNotLoad')} ${error}`} onRetry={refresh} /> : <ProjectList projects={visibleProjects} />}
  </>
}
