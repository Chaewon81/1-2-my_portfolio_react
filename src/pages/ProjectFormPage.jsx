import { useNavigate, useParams } from 'react-router-dom'
import { useProjectDetail } from '../hooks/useProjectDetail.js'
import { useProjects } from '../hooks/useProjects.js'
import { useLanguage } from '../hooks/useLanguage.js'
import { LoadingState } from '../components/states/LoadingState.jsx'
import { ErrorState } from '../components/states/ErrorState.jsx'
import { ProjectForm } from '../components/ProjectForm.jsx'
import { NotFoundPage } from './NotFoundPage.jsx'
import { useAuth } from '../hooks/useAuth.js'

export function ProjectFormPage({ mode }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const { t } = useLanguage()
  const { user } = useAuth()
  const { project, loading, error } = useProjectDetail(mode === 'edit' ? id : '')
  const { createProject, updateProject } = useProjects({ autoLoad: false })

  if (mode === 'edit' && loading) return <LoadingState message={t('loadingEdit')} />
  if (mode === 'edit' && error) return <ErrorState message={`${t('couldNotLoadOne')} ${error}`} />
  if (mode === 'edit' && !project) return <NotFoundPage />
  if (mode === 'edit' && project.user_id !== user?.id) return <NotFoundPage />

  async function saveProject(values) {
    const savedProject = mode === 'edit'
      ? await updateProject(project.id, values)
      : await createProject(values)
    navigate(`/projects/${savedProject.id}`, { state: { notice: mode === 'edit' ? t('updated') : t('created') } })
  }

  return <ProjectForm key={project?.id ?? 'new-project'} project={project} mode={mode} onSave={saveProject} t={t} />
}
