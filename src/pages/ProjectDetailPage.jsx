import { useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { useProjectDetail } from '../hooks/useProjectDetail.js'
import { useProjects } from '../hooks/useProjects.js'
import { LoadingState } from '../components/states/LoadingState.jsx'
import { ErrorState } from '../components/states/ErrorState.jsx'
import { NotFoundPage } from './NotFoundPage.jsx'
import { useLanguage } from '../hooks/useLanguage.js'
import { projectText } from '../lib/projectText.js'
import { Button } from '../components/Button.jsx'
import { useAuth } from '../hooks/useAuth.js'

export function ProjectDetailPage() {
  const { language, t } = useLanguage()
  const { user } = useAuth()
  const { id } = useParams()
  const navigate = useNavigate()
  const location = useLocation()
  const { project, loading, error } = useProjectDetail(id)
  const { deleteProject } = useProjects({ autoLoad: false })
  const [deleteError, setDeleteError] = useState('')
  const [deleting, setDeleting] = useState(false)

  async function handleDelete() {
    if (!window.confirm(t('deleteConfirm'))) return
    setDeleting(true)
    setDeleteError('')
    try {
      await deleteProject(id)
      navigate('/projects', { state: { notice: t('deleted') } })
    } catch (requestError) {
      setDeleteError(requestError.message || 'Could not delete this project.')
      setDeleting(false)
    }
  }

  if (loading) return <LoadingState message={t('loadingProject')} />
  if (error) return <ErrorState message={`${t('couldNotLoadOne')} ${error}`} />
  if (!project) return <NotFoundPage />

  return <article className="form-shell">
    {location.state?.notice && <p className="form-success" role="status">{location.state.notice}</p>}
    <div className="page-intro"><span className="tag">{project.kind === 'Professional experience' ? t('kindProfessional') : project.kind === 'Work improvement' ? t('kindImprovement') : t('kindLearning')}</span><h1>{projectText(project, 'title', language)}</h1><p className="lead">{projectText(project, 'summary', language)}</p></div>
    <section className="section-block"><h2>{t('myRole')}</h2><p className="section-copy">{projectText(project, 'role', language)}</p></section>
    <section className="section-block"><h2>{t('learningOutcome')}</h2><p className="section-copy">{projectText(project, 'learning', language)}</p></section>
    <section className="section-block"><h2>{t('toolsFocus')}</h2><div className="tools-panel">{(project.tools ?? []).length ? project.tools.map((tool) => <span className="tool-chip" key={tool}>{tool}</span>) : <span className="muted">—</span>}</div></section>
    {deleteError && <ErrorState message={`Could not delete this project. ${deleteError}`} />}
    <div className="inline-actions"><Link className="button button-quiet" to="/projects">{t('backProjects')}</Link>{user && project.user_id === user.id && <><Link className="button button-primary" to={`/projects/${id}/edit`}>{t('editProject')}</Link><Button variant="danger" onClick={handleDelete} disabled={deleting}>{deleting ? t('deleting') : t('deleteProject')}</Button></>}</div>
  </article>
}
