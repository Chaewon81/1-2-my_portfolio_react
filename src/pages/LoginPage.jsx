import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth.js'
import { useLanguage } from '../hooks/useLanguage.js'
import { ErrorState } from '../components/states/ErrorState.jsx'

export function LoginPage() {
  const { signIn, signUp } = useAuth()
  const { language } = useLanguage()
  const ko = language === 'ko'
  const navigate = useNavigate()
  const location = useLocation()
  const [mode, setMode] = useState('signin')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  async function submit(event) {
    event.preventDefault()
    setBusy(true); setError(''); setMessage('')
    const result = mode === 'signin' ? await signIn(email, password) : await signUp(email, password)
    setBusy(false)
    if (result.error) { setError(result.error.message); return }
    if (mode === 'signup' && !result.data.session) {
      setMessage(ko ? '가입 요청을 보냈어요. 이메일 인증을 완료한 뒤 로그인해 주세요.' : 'Sign-up received. Confirm your email, then sign in.')
      setMode('signin')
      return
    }
    navigate(location.state?.from?.pathname || '/projects', { replace: true })
  }

  return <section className="form-shell">
    <div className="page-intro"><p className="eyebrow">Supabase Auth</p><h1>{mode === 'signin' ? (ko ? '로그인' : 'Sign in') : (ko ? '계정 만들기' : 'Create account')}</h1><p className="lead">{ko ? '프로젝트를 등록하고 관리하려면 로그인해 주세요.' : 'Sign in to add and manage your projects.'}</p></div>
    <form className="project-form" onSubmit={submit}>
      <label className="practice-label" htmlFor="auth-email">Email</label>
      <input className="practice-input" id="auth-email" type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} />
      <label className="practice-label" htmlFor="auth-password">{ko ? '비밀번호 (최소 6자)' : 'Password (at least 6 characters)'}</label>
      <input className="practice-input" id="auth-password" type="password" autoComplete={mode === 'signin' ? 'current-password' : 'new-password'} minLength={6} required value={password} onChange={(event) => setPassword(event.target.value)} />
      {error && <ErrorState message={error} />}{message && <p className="form-success" role="status">{message}</p>}
      <div className="inline-actions"><button className="button button-primary" disabled={busy}>{busy ? (ko ? '처리 중…' : 'Please wait…') : mode === 'signin' ? (ko ? '로그인' : 'Sign in') : (ko ? '가입하기' : 'Sign up')}</button><Link className="button button-quiet" to="/projects">{ko ? '취소' : 'Cancel'}</Link></div>
      <p className="muted auth-switch">{mode === 'signin' ? (ko ? '처음 오셨나요?' : 'New here?') : (ko ? '이미 계정이 있나요?' : 'Already have an account?')} <button className="text-button" type="button" onClick={() => { setMode(mode === 'signin' ? 'signup' : 'signin'); setError(''); setMessage('') }}>{mode === 'signin' ? (ko ? '계정 만들기' : 'Create an account') : (ko ? '로그인' : 'Sign in')}</button></p>
    </form>
  </section>
}
