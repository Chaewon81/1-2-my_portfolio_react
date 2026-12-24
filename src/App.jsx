import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { SiteLayout } from './components/SiteLayout.jsx'
import { HomePage } from './pages/HomePage.jsx'
import { AboutPage } from './pages/AboutPage.jsx'
import { ProjectsPage } from './pages/ProjectsPage.jsx'
import { ProjectDetailPage } from './pages/ProjectDetailPage.jsx'
import { ProjectFormPage } from './pages/ProjectFormPage.jsx'
import { NotFoundPage } from './pages/NotFoundPage.jsx'
import { LanguageProvider } from './context/LanguageContext.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import { RequireAuth } from './components/RequireAuth.jsx'
import { LoginPage } from './pages/LoginPage.jsx'

export default function App() {
  return (
    <LanguageProvider>
      <AuthProvider><BrowserRouter>
        <Routes>
          <Route element={<SiteLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route element={<RequireAuth />}>
              <Route path="/projects/new" element={<ProjectFormPage mode="create" />} />
              <Route path="/projects/:id/edit" element={<ProjectFormPage mode="edit" />} />
            </Route>
            <Route path="/projects/:id" element={<ProjectDetailPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter></AuthProvider>
    </LanguageProvider>
  )
}
