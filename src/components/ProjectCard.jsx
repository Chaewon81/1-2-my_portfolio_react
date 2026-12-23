import { memo } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../hooks/useLanguage.js'
import { projectText } from '../lib/projectText.js'

export const ProjectCard = memo(function ProjectCard({ project }) {
  const { language, t } = useLanguage()
  const kind = project.kind === 'Professional experience' ? t('kindProfessional') : project.kind === 'Work improvement' ? t('kindImprovement') : t('kindLearning')
  return (
    <Link className="card" to={`/projects/${project.id}`}>
      <span className="tag">{kind}</span>
      <h3>{projectText(project, 'title', language)}</h3>
      <p className="muted">{projectText(project, 'summary', language)}</p>
    </Link>
  )
})
