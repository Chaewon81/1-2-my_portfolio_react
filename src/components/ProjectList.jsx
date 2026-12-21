import { ProjectCard } from './ProjectCard.jsx'
import { EmptyState } from './states/EmptyState.jsx'
import { useLanguage } from '../hooks/useLanguage.js'

export function ProjectList({ projects }) {
  const { t } = useLanguage()
  if (projects.length === 0) return <EmptyState title={t('emptyTitle')} message={t('emptyMessage')} />
  return <div className="card-grid">{projects.map((project) => <ProjectCard key={project.id} project={project} />)}</div>
}
