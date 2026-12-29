import { ArrowLeft, Menu, Moon, Sun, X } from 'lucide-react'
import { AnimatePresence, m } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { Resume } from '../ui/Controls'
import { person } from '../../data/portfolio'

const sections = ['Home', 'About', 'Projects', 'Experience', 'Research', 'Leadership', 'Contact']

function Theme() {
  const [light, setLight] = useState(false)
  useEffect(() => { setLight(document.documentElement.dataset.theme === 'light') }, [])
  function change() {
    const theme = light ? 'dark' : 'light'
    document.documentElement.dataset.theme = theme
    setLight(!light)
    try { localStorage.setItem('portfolio-theme', theme) } catch { /* Storage can be disabled. */ }
  }
  return <button className="icon-btn theme-btn" aria-label={'Switch to ' + (light ? 'dark' : 'light') + ' mode'} onClick={change}>
    <Sun className="sun"/><Moon className="moon"/>
  </button>
}

function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState('Home')
  useEffect(() => {
    if (!enabled) return
    const elements = sections.map(s => document.getElementById(s.toLowerCase()))
    function update() {
      const y = Math.min(window.innerHeight * 0.3, 220)
      const bottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 3
      const index = elements.reduce((value, el, i) => el && el.getBoundingClientRect().top <= y ? i : value, 0)
      setActive(bottom ? 'Contact' : sections[index])
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [enabled])
  return active
}

export default function Header() {
  const { pathname } = useLocation()
  const home = pathname === '/'
  const active = useActiveSection(home)
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const header = useRef<HTMLElement>(null)
  useEffect(() => {
    function outside(event: Event) {
      if (!header.current?.contains(event.target as Node)) setOpen(false)
    }
    function escape(event: KeyboardEvent) {
      if (event.key === 'Escape' && open) {
        setOpen(false)
        toggle.current?.focus()
      }
    }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
      document.removeEventListener('keydown', escape)
    }
  }, [open])
  const links = sections.map(label =>
    <a key={label} href={'#' + label.toLowerCase()} onClick={() => setOpen(false)}
      aria-current={active === label ? 'location' : undefined}>
      {label}
      {active === label && <m.span className="active-line" transition={{ duration: 0.2 }} layoutId="section"/>}
    </a>)
  return <header ref={header} className="site-header">
    <div className="wrap nav-inner flex items-center justify-between">
      <Link to="/#home" className="logo" aria-label={person.name + ', home'} onClick={() => setOpen(false)}>
        <svg viewBox="0 0 54 32" width="54" height="32" fill="none" strokeWidth="5.6" aria-hidden="true">
          <g transform="translate(2 0) skewX(-9)">
            <path d="M26 4H13C4 4 4 16 13 16H19C27 16 27 28 19 28H5" stroke="currentColor"/>
            <path d="M30 4H40C48 4 48 16 40 16H30H42C50 16 50 28 42 28H30Z" stroke="var(--accent)"/>
          </g>
        </svg>
      </Link>
      {home ? <nav className="desktop-nav" aria-label="Main">{links}</nav>
        : <Link className="text-link back-link" to={pathname.startsWith('/projects/') ? '/#projects' : '/'}><ArrowLeft/>Portfolio</Link>}
      <div className="nav-actions flex items-center">
        <Theme/><Resume variant="nav"/>
        {home && <button ref={toggle} className="icon-btn hamburger" aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
          {open ? <X/> : <Menu/>}
        </button>}
      </div>
    </div>
    <AnimatePresence>
      {open && home && <m.nav id="mobile-nav" aria-label="Mobile" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}>
        {links}<Link to="/recruiter" onClick={() => setOpen(false)}>Recruiter View</Link>
      </m.nav>}
    </AnimatePresence>
  </header>
}
