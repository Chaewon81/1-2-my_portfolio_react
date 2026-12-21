import { Link } from 'react-router-dom'
import { useLanguage } from '../hooks/useLanguage.js'

export function NotFoundPage() {
  const { t } = useLanguage()
  return <section className="not-found"><p className="eyebrow">{t('notFoundEyebrow')}</p><h1>{t('notFoundTitle')}</h1><p className="muted">{t('notFoundText')}</p><Link className="button button-primary" to="/">{t('goHome')}</Link></section>
}
