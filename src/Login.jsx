import { useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { HilLogo } from './components/HilLogo'
import { useAuth } from './context/AuthContext'

const AUTH_ERRORS = {
  'auth/invalid-credential': 'Invalid email or password.',
  'auth/user-not-found': 'Invalid email or password.',
  'auth/wrong-password': 'Invalid email or password.',
  'auth/invalid-email': 'Invalid email or password.',
  'auth/too-many-requests': 'Too many attempts. Try again later.',
  'auth/user-disabled': 'This account has been disabled.',
}

export default function Login() {
  const { user, loading, login, firebaseReady, firebaseInitError } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from?.pathname || '/dashboard/case-coverage'

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [formError, setFormError] = useState('')

  if (loading) {
    return (
      <div className="route-loading" role="status">
        <span className="route-loading__spinner" aria-hidden />
        <span>Loading…</span>
      </div>
    )
  }

  if (user) {
    return <Navigate to={from} replace />
  }

  const configError =
    !firebaseReady
      ? 'Firebase is not configured. Add VITE_FIREBASE_* variables to your .env file.'
      : firebaseInitError
        ? `Firebase failed to start: ${firebaseInitError}`
        : ''

  async function handleSubmit(e) {
    e.preventDefault()
    setFormError('')
    setSubmitting(true)
    try {
      await login(email.trim(), password)
      navigate(from, { replace: true })
    } catch (err) {
      const code = err?.code
      setFormError(
        AUTH_ERRORS[code] ||
          err?.message ||
          'Invalid email or password.',
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="login-page">
      <div className="login-card card">
        <div className="login-card__header" aria-label="HIL Dashboard">
          <HilLogo className="login-card__logo" size={44} />
          <div>
            <h1 className="login-card__title">HIL Dashboard</h1>
            <p className="login-card__hint">Sign in with your team account</p>
          </div>
        </div>

        <form className="login-form" onSubmit={handleSubmit} noValidate>
          <label className="field">
            <span className="field__label">Email</span>
            <input
              className="field__input"
              type="email"
              name="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={submitting || !firebaseReady}
            />
          </label>

          <label className="field">
            <span className="field__label">Password</span>
            <input
              className="field__input"
              type="password"
              name="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              disabled={submitting || !firebaseReady}
            />
          </label>

          {configError || formError ? (
            <p className="form-error" role="alert">
              {configError || formError}
            </p>
          ) : null}

          <button
            type="submit"
            className="btn btn--primary btn--block"
            disabled={!firebaseReady || submitting}
          >
            {submitting ? 'Signing in…' : 'Login'}
          </button>
        </form>
      </div>
    </div>
  )
}
