import { NavLink, Link, Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { contact } from '../data/resume'

const navItems = [
  { to: '/resume', label: 'Resume' },
  { to: '/projects', label: 'Projects' },
  { to: '/dataviz', label: 'Data Viz' },
  { to: '/art', label: 'Art' },
]

// Pages that want the wider content column.
const widePaths = ['/projects', '/dataviz', '/art']

export default function Layout() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  const mainClass =
    pathname === '/' ? 'home' : widePaths.includes(pathname) ? 'wide' : undefined

  return (
    <div className="site">
      <header className="site-header">
        <div className="header-inner">
          <Link to="/" className="wordmark">
            Christopher Chiu
          </Link>
          <nav className="site-nav">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => (isActive ? 'active' : '')}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>
      <main className={mainClass} key={pathname}>
        <Outlet />
      </main>
      <footer className="site-footer">
        <span>© {new Date().getFullYear()} Christopher Chiu</span>
        <span>
          <a href={contact.github}>GitHub</a> · <a href={contact.linkedin}>LinkedIn</a> ·{' '}
          <a href={contact.twitter}>Twitter</a> · <a href={`mailto:${contact.email}`}>Email</a>
        </span>
      </footer>
    </div>
  )
}
