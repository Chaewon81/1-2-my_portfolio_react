import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ErrorState } from './states/ErrorState.jsx'
import { Button } from './Button.jsx'

export function ProjectForm({ project, mode, onSave, t }) {
  const [form, setForm] = useState({
    title: project?.title ?? '',
    summary: project?.summary ?? '',
    kind: project?.kind ?? 'Learning project',
    role: project?.role ?? '',
    learning: project?.learning ?? '',
    tools: (project?.tools ?? []).join(', '),
  })
  const [errors, setErrors] = useState({})
  const [requestError, setRequestError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const isEditing = mode === 'edit'

  function handleChange(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '' }))
    setRequestError('')
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = {}
    if (!form.title.trim()) nextErrors.title = t('enterTitle')
    if (!form.summary.trim()) nextErrors.summary = t('enterSummary')
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setSubmitting(true)
    setRequestError('')
    const payload = {
      title: form.title.trim(),
      summary: form.summary.trim(),
      kind: form.kind,
      role: form.role.trim(),
      learning: form.learning.trim(),
      tools: form.tools.split(',').map((tool) => tool.trim()).filter(Boolean),
    }
    try {
      await onSave(payload)
    } catch (error) {
      setRequestError(error.message || 'The request failed. Please try again.')
      setSubmitting(false)
    }
  }

  return <section className="form-shell">
    <div className="page-intro"><p className="eyebrow">{t('editorEyebrow')}</p><h1>{isEditing ? t('editTitle') : t('createTitle')}</h1><p className="muted">{t('requiredNote')}</p></div>
    <form className="project-form" onSubmit={handleSubmit} noValidate>
      <label className="practice-label" htmlFor="project-title">{t('fieldTitle')} <span aria-hidden="true">*</span></label>
      <input id="project-title" className="practice-input" name="title" value={form.title} onChange={handleChange} aria-invalid={Boolean(errors.title)} aria-describedby={errors.title ? 'project-title-error' : undefined} disabled={submitting} />
      {errors.title && <p className="field-error" id="project-title-error">{errors.title}</p>}

      <label className="practice-label" htmlFor="project-summary">{t('fieldSummary')} <span aria-hidden="true">*</span></label>
      <textarea id="project-summary" className="practice-input" name="summary" rows="4" value={form.summary} onChange={handleChange} aria-invalid={Boolean(errors.summary)} aria-describedby={errors.summary ? 'project-summary-error' : undefined} disabled={submitting} />
      {errors.summary && <p className="field-error" id="project-summary-error">{errors.summary}</p>}

      <label className="practice-label" htmlFor="project-kind">{t('fieldKind')}</label>
      <select id="project-kind" className="practice-input" name="kind" value={form.kind} onChange={handleChange} disabled={submitting}><option value="Learning project">{t('kindLearning')}</option><option value="Professional experience">{t('kindProfessional')}</option><option value="Work improvement">{t('kindImprovement')}</option></select>

      <label className="practice-label" htmlFor="project-role">{t('fieldRole')}</label>
      <textarea id="project-role" className="practice-input" name="role" rows="3" value={form.role} onChange={handleChange} disabled={submitting} />

      <label className="practice-label" htmlFor="project-learning">{t('fieldLearning')}</label>
      <textarea id="project-learning" className="practice-input" name="learning" rows="3" value={form.learning} onChange={handleChange} disabled={submitting} />

      <label className="practice-label" htmlFor="project-tools">{t('fieldTools')}</label>
      <input id="project-tools" className="practice-input" name="tools" value={form.tools} onChange={handleChange} placeholder="React, Supabase" disabled={submitting} />

      {requestError && <ErrorState message={`${t('saveFailed')} ${requestError}`} />}
      <div className="inline-actions">
        <Button type="submit" disabled={submitting}>{submitting ? t('saving') : isEditing ? t('saveChanges') : t('create')}</Button>
        <Link className="button button-quiet" to={project ? `/projects/${project.id}` : '/projects'}>{t('cancel')}</Link>
      </div>
    </form>
  </section>
}
