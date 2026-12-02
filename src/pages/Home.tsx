import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, BookOpen, Check, Search, X } from 'lucide-react'
import { moduleCatalog, moduleGroups } from '@/data/modules'
import { useModuleProgress } from '@/store/moduleProgress'

export function Home() {
  const [query, setQuery] = useState('')
  const [group, setGroup] = useState('All topics')
  const passed = useModuleProgress(state => state.passed)
  const completed = moduleCatalog.filter(module => passed[module.id]).length
  const next = moduleCatalog.find(module => !passed[module.id])
  const words = query.trim().toLowerCase().split(/\s+/)
  const visible = moduleCatalog.filter(module => {
    const searchable = [module.title, module.description, module.keywords].join(' ').toLowerCase()
    return (group === 'All topics' || module.group === group) && words.every(word => searchable.includes(word))
  })

  return (
    <div className="home-page">
      <section className="course-hero" aria-labelledby="course-title">
        <img className="hero-photo" src="/serum-tubes.webp" alt="" width="1152" height="768" fetchPriority="high" />
        <div className="hero-copy">
          <h1 id="course-title">Clinical chemistry<br /><em>at the bench.</em></h1>
          <p>Follow a specimen from collection to interpretation. Practice the decisions behind a reliable lab result.</p>
          <div className="hero-actions">
            <Link className="hero-primary" to={next ? '/' + next.id : '/assessment'}>
              {completed === 0 ? 'Start learning' : next ? 'Continue learning' : 'Take the assessment'} <ArrowRight size={17} />
            </Link>
            <Link className="hero-secondary" to="/cases">Work a case <ArrowUpRight size={16} /></Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="curriculum" className="curriculum">
        <div className="catalog-heading">
          <div>
            <h2 id="curriculum">The curriculum</h2>
            <p>Work through the modules in order, or find the topic you need.</p>
          </div>
          <div className="course-progress">
            <span><BookOpen size={15} /> Checkpoints passed</span><strong>{completed} / {moduleCatalog.length} modules</strong>
            <progress value={completed} max={moduleCatalog.length} aria-label="Modules with all checkpoints passed this session" />
          </div>
        </div>
        <div className="catalog-tools">
          <div className="filter-list" role="group" aria-label="Filter modules by subject">
            {['All topics', ...moduleGroups].map(name => (
              <button type="button" key={name} aria-pressed={group === name} onClick={() => setGroup(name)}>{name}</button>
            ))}
          </div>
          <label className="search-box">
            <Search size={16} aria-hidden="true" />
            <input type="search" aria-label="Search modules" placeholder="Search modules" value={query} onChange={event => setQuery(event.target.value)} />
          </label>
        </div>
        <span className="sr-only" role="status">{visible.length} matching modules</span>
        <div className="module-grid">
          {visible.map(module => (
            <Link key={module.id} to={'/' + module.id} className="module-card">
              <div className="module-meta">
                <span className="module-symbol"><module.icon size={22} strokeWidth={1.65} aria-hidden="true" /></span>
                <span className="module-count">Module {String(moduleCatalog.indexOf(module) + 1).padStart(2, '0')}</span>
                {passed[module.id] && <span className="passed"><Check size={13} /> Passed</span>}
              </div>
              <h3>{module.title}</h3>
              <p>{module.description}</p>
              <span className="module-open" aria-hidden="true"><ArrowRight size={17} /></span>
            </Link>
          ))}
        </div>
        {!visible.length && (
          <div className="no-results">
            <p>No modules match your filters.</p>
            <button type="button" onClick={() => { setQuery(''); setGroup('All topics') }}><X size={15} /> Clear filters</button>
          </div>
        )}
      </section>
    </div>
  )
}
