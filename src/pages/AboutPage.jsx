import { useLanguage } from '../hooks/useLanguage.js'

export function AboutPage() {
  const { t } = useLanguage()
  return (
    <article className="form-shell">
      <div className="page-intro"><p className="eyebrow">{t('aboutEyebrow')}</p><h1>{t('aboutTitle')}</h1></div>
      <p className="lead">{t('aboutLead')}</p>
      <section className="section-block"><h2>{t('whatIDo')}</h2><p className="section-copy">{t('aboutText1')}</p><p className="section-copy">{t('aboutText2')}</p></section>
      <section className="section-block"><h2>{t('areas')}</h2><div className="card-grid"><article className="card"><h3>{t('engineering')}</h3><p className="muted">{t('engineeringText')}</p></article><article className="card"><h3>{t('sales')}</h3><p className="muted">{t('salesText')}</p></article></div></section>
    </article>
  )
}
