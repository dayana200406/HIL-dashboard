import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { HilLogo } from './HilLogo'
import { useAuth } from '../context/AuthContext'

const nav = [
  { to: '/dashboard/case-coverage', label: 'Case Coverage' },
  { to: '/dashboard/tat', label: 'TAT' },
  { to: '/dashboard/errors', label: 'Errors' },
]

export function AppShell() {
  const { logout, user } = useAuth()
  const navigate = useNavigate()

  async function handleSignOut() {
    try {
      await logout()
    } catch {
      /* ignore */
    }
    navigate('/login', { replace: true })
  }

  return (
    <div className="app-shell">
      <aside className="app-shell__sidebar" aria-label="Main">
        <div className="app-shell__brand" aria-label="HIL Dashboard">
          <HilLogo className="app-shell__logo" size={36} />
          <div>
            <div className="app-shell__title">HIL Dashboard</div>
            <div className="app-shell__subtitle">
              {user?.email ?? 'Metabase · v1'}
            </div>
          </div>
        </div>

        <nav className="app-shell__nav">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `app-shell__nav-link${isActive ? ' app-shell__nav-link--active' : ''}`
              }
              end
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="app-shell__sidebar-footer">
          <button type="button" className="btn btn--ghost" onClick={handleSignOut}>
            Logout
          </button>
        </div>
      </aside>

      <div className="app-shell__main">
        <Outlet />
      </div>
    </div>
  )
}
