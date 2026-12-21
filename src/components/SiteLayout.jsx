import { NavLink, Outlet } from 'react-router-dom'
import { useLanguage } from '../hooks/useLanguage.js'

export function SiteLayout() {
  const { language, setLanguage, t } = useLanguage()
  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="header-inner">
          <NavLink className="brand" to="/">CHAEWON <span>LEE</span></NavLink>
          <nav className="main-nav" aria-label="Main navigation">
            <NavLink to="/about">{t('navAbout')}</NavLink>
            <NavLink to="/projects">{t('navProjects')}</NavLink>
            <NavLink to="/projects/new">{t('navNew')}</NavLink>
            <span className="language-switch" role="group" aria-label="Language">
              <button type="button" aria-pressed={language === 'en'} onClick={() => setLanguage('en')}>EN</button>
              <button type="button" aria-pressed={language === 'ko'} onClick={() => setLanguage('ko')}>KR</button>
            </span>
          </nav>
        </div>
      </header>
      <main className="main-content"><Outlet /></main>
      <footer className="site-footer">{t('footer')}</footer>
    </div>
  )
}
