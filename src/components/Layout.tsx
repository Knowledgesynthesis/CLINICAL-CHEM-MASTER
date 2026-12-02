import { useEffect, useRef } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { BookOpen, ClipboardCheck, FlaskConical, FolderOpen, Settings } from 'lucide-react'
import { moduleCatalog } from '@/data/modules'

export function Layout() {
  const { pathname } = useLocation()
  const main = useRef<HTMLElement>(null)
  const previous = useRef(pathname)
  const lesson = moduleCatalog.find(module => '/' + module.id === pathname)
  useEffect(() => {
    document.title = pathname === '/' ? 'Clinical Chem Master' : (lesson?.title || main.current?.querySelector('h1')?.textContent || 'Curriculum') + ' | Clinical Chem Master'
    if (previous.current !== pathname) {
      previous.current = pathname
      window.scrollTo(0, 0)
      main.current?.focus({ preventScroll: true })
    }
  }, [pathname, lesson])

  return (
    <div className="site-frame">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header">
        <div className="header-inner">
          <Link to="/" className="brand">
            <span className="brand-mark"><FlaskConical size={22} strokeWidth={1.75} /></span>
            <span>Clinical Chem <b>Master</b></span>
          </Link>
          <nav aria-label="Main navigation" className="main-nav">
            <NavLink to="/" end className={({ isActive }) => isActive || lesson ? 'current' : ''}><BookOpen /> Curriculum</NavLink>
            <NavLink to="/cases" className={({ isActive }) => isActive ? 'current' : ''}><FolderOpen /> Cases</NavLink>
            <NavLink to="/assessment" className={({ isActive }) => isActive ? 'current' : ''}><ClipboardCheck /> Assessment</NavLink>
            <NavLink to="/settings" aria-label="Settings" title="Settings" className={({ isActive }) => 'settings-link' + (isActive ? ' current' : '')}><Settings /></NavLink>
          </nav>
        </div>
      </header>
      <main className="site-main" id="main-content" tabIndex={-1} ref={main}><Outlet /></main>
      <footer className="site-footer">
        <span>Clinical Chem Master</span>
        <span>For clinical chemistry training. Cases use fictional values.</span>
      </footer>
    </div>
  )
}
