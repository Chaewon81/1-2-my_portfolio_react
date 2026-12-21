import { Link } from 'react-router-dom'
import { ProjectList } from '../components/ProjectList.jsx'
import { SectionHeading } from '../components/SectionHeading.jsx'
import { ButtonLink } from '../components/ButtonLink.jsx'
import { useProjects } from '../hooks/useProjects.js'
import { LoadingState } from '../components/states/LoadingState.jsx'
import { ErrorState } from '../components/states/ErrorState.jsx'
import { useLanguage } from '../hooks/useLanguage.js'

export function HomePage() {
  const { t } = useLanguage()
  const { projects, loading, error, refresh } = useProjects()

  return (
    <>
      <section className="hero">
        <p className="eyebrow">{t('homeEyebrow')}</p>
        <h1>{t('homeTitleA')}<span>{t('homeTitleB')}</span>{t('homeTitleC')}</h1>
        <p className="lead">{t('homeLead')}</p>
        <div className="hero-actions"><ButtonLink to="/about">{t('aboutButton')}</ButtonLink><ButtonLink to="/projects" variant="quiet">{t('exploreButton')}</ButtonLink></div>
      </section>
      <section>
        <SectionHeading title={t('selected')} action={<Link className="text-link" to="/projects">{t('viewAll')}</Link>} />
        {loading ? <LoadingState message={t('loadingFeatured')} /> : error ? <ErrorState message={`${t('couldNotLoad')} ${error}`} onRetry={refresh} /> : <ProjectList projects={projects.slice(0, 2)} />}
      </section>
    </>
  )
}
