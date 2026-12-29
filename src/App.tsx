import { useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router'
import { ArrowUp } from 'lucide-react'
import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion'
import Header from './components/navigation/Header'
import { Metadata } from './components/layout/Metadata'
import { Socials } from './components/ui/Controls'
import { person, projects } from './data/portfolio'
import { Home } from './pages/Home'
import { CaseStudy } from './pages/CaseStudy'
import { Recruiter } from './pages/Recruiter'

export function App() {
  const { pathname, hash, key } = useLocation()
  const path = pathname.replace(/\/+$/, '') || '/'
  const project = projects.find(p => '/projects/' + p.slug === path)
  const recruiter = path === '/recruiter'
  const lastPath = useRef(path)
  useEffect(() => {
    const changed = lastPath.current !== path
    lastPath.current = path
    const anchor = document.getElementById(hash.slice(1))
    if (anchor) {
      anchor.scrollIntoView({behavior: changed ? 'instant' : 'auto'})
    } else if (changed) {
      window.scrollTo({top: 0, behavior: 'instant'})
    }
    if (changed) document.getElementById('main')?.focus({ preventScroll: true })
  }, [path, hash, key])
  return <MotionConfig reducedMotion="user">
    <LazyMotion features={domAnimation}>
      <div className="site">
        <Metadata path={path} project={project}/>
        <a href="#main" className="skip">Skip to content</a>
        <Header/>
        <main tabIndex={-1} id="main">
          {path === '/' ? <Home/> : project ? <CaseStudy project={project}/> : recruiter ? <Recruiter/> :
            <div className="wrap section"><h1>Page not found</h1><Link className="btn" to="/">Back to portfolio</Link></div>}
        </main>
        <footer className="wrap flex flex-wrap items-center justify-between gap-x-5">
          <span>© {new Date().getFullYear()} {person.name}</span><Socials email/>
          <a className="text-link" href={path === '/' ? '#home' : '#main'}>Back to top<ArrowUp/></a>
        </footer>
      </div>
    </LazyMotion>
  </MotionConfig>
}
