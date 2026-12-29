import { useState, type ComponentProps, type ReactNode } from 'react'
import { ArrowUpRight, Check, Copy, Download, FileText, Mail } from 'lucide-react'
import { person, site } from '../../data/portfolio'

export function External(props: ComponentProps<'a'>) {
  return <a {...props} target="_blank" rel="noopener noreferrer" />
}

export function BrandIcon({ network }: { network: 'GitHub' | 'LinkedIn' }) {
  return <svg aria-hidden="true" fill="currentColor" viewBox="0 0 24 24" width="21" height="21">
    {network === 'GitHub'
      ? <path d="M12 .8a11.5 11.5 0 0 0-3.64 22.4c.58.1.79-.25.79-.55v-2.23c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.72.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.56-.29-5.25-1.28-5.25-5.7 0-1.26.45-2.29 1.18-3.1-.12-.28-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18A11 11 0 0 1 12 6.23c.98 0 1.96.13 2.88.39 2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.24 2.76.12 3.05.74.8 1.18 1.83 1.18 3.09 0 4.43-2.7 5.4-5.27 5.69.42.36.79 1.06.79 2.14v3.24c0 .3.21.66.79.55A11.5 11.5 0 0 0 12 .8Z"/>
      : <path fillRule="evenodd" d="M3.3 1.5h17.4c1 0 1.8.8 1.8 1.8v17.4c0 1-.8 1.8-1.8 1.8H3.3c-1 0-1.8-.8-1.8-1.8V3.3c0-1 .8-1.8 1.8-1.8Zm1.4 7.9h3.1v10H4.7Zm1.55-5a1.8 1.8 0 1 1 0 3.6 1.8 1.8 0 0 1 0-3.6Zm3.55 5h3v1.35c.45-.85 1.55-1.64 3.05-1.64 3.26 0 3.86 2.14 3.86 4.94v5.35h-3.12v-4.75c0-1.13-.02-2.61-1.59-2.61-1.6 0-2.08 1.25-2.08 2.53v4.83H9.8Z"/>}
  </svg>
}

export function Socials({ labels = false, email = false }: { labels?: boolean; email?: boolean }) {
  return <div className="socials flex flex-wrap items-center">
    {(['GitHub', 'LinkedIn'] as const).map(network =>
      <External key={network} aria-label={network} href={network === 'GitHub' ? person.github : person.linkedin}>
        <BrandIcon network={network}/>{labels && network}
      </External>)}
    {email && <a aria-label="Email Shreya" href={'mailto:' + person.email}><Mail size={22}/>{labels && 'Email'}</a>}
  </div>
}

export function Resume({ variant = 'download' }: { variant?: 'view' | 'nav' | 'download' }) {
  if (!site.resume) return null
  if (variant === 'view') return <External href={site.resume} className="btn"><FileText/>View Resume</External>
  return <a href={site.resume} className={'btn ' + (variant === 'nav' ? 'nav-resume' : '')} download>
    {variant === 'nav' ? 'Resume' : 'Download Resume'}<Download/>
  </a>
}

export function CopyEmail() {
  const [feedback, setFeedback] = useState('')
  async function copy() {
    try {
      await navigator.clipboard.writeText(person.email)
      setFeedback('Email copied')
    } catch {
      setFeedback('Select the address below to copy')
    }
    window.setTimeout(() => setFeedback(''), 3600)
  }
  return <button className="btn" onClick={copy}>{feedback === 'Email copied' ? <Check/> : <Copy/>}
    <span aria-live="polite">{feedback || 'Copy Email'}</span></button>
}

export function Tags({ items }: { items: string[] }) {
  return <ul className="tags flex flex-wrap gap-2">{items.map(item => <li key={item}>{item}</li>)}</ul>
}

export function OutLink({ href, children }: { href: string; children: ReactNode }) {
  return <External className="text-link" href={href}>{children}<ArrowUpRight/></External>
}
