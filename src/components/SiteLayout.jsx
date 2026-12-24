import { NavLink, Outlet } from 'react-router-dom'
import { useLanguage } from '../hooks/useLanguage.js'
import { useAuth } from '../hooks/useAuth.js'
import { useNavigate } from 'react-router-dom'

export function SiteLayout() {
  const { language, setLanguage, t } = useLanguage()
  const { user, signOut } = useAuth()
  const navigate = useNavigate()
  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="header-inner">
          <NavLink className="brand" to="/">CHAEWON <span>LEE</span></NavLink>
          <nav className="main-nav" aria-label="Main navigation">
            <NavLink to="/about">{t('navAbout')}</NavLink>
            <NavLink to="/projects">{t('navProjects')}</NavLink>
            {user && <NavLink to="/projects/new">{t('navNew')}</NavLink>}
            {user ? <button className="nav-auth" type="button" onClick={async () => { await signOut(); navigate('/') }}>{language === 'ko' ? '로그아웃' : 'Sign out'}</button> : <NavLink to="/login">{language === 'ko' ? '로그인' : 'Sign in'}</NavLink>}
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
