import { ArrowRight, ArrowUpRight, AudioLines, Fuel, Hand, HeartPulse, Mic } from 'lucide-react'
import { Link } from 'react-router'
import type { Project } from '../../types/portfolio'
import { person, projects, otherProjects } from '../../data/portfolio'
import { BrandIcon, External, OutLink, Tags } from '../ui/Controls'

export function ProjectLinks({ project, detail = false }: { project: Project; detail?: boolean }) {
  return <div className="project-links flex flex-wrap items-center">
    {!detail && <Link to={'/projects/' + project.slug} className="btn case-link">View Case Study<ArrowRight/></Link>}
    <External className={detail ? 'btn case-link' : 'text-link'} href={project.demo}>Live Demo<ArrowUpRight/></External>
    {project.repository && <External className="text-link" href={project.repository}><BrandIcon network="GitHub"/>GitHub</External>}
  </div>
}

export function ProjectImage({ project, detail = false }: { project: Project; detail?: boolean }) {
  const { screenshot, accent, steps } = project
  const Icon = { teal: Mic, amber: AudioLines, green: Fuel }[accent]
  return <div className={'project-image ' + accent}>
    {accent === 'amber' && <svg className="wave" viewBox="0 0 600 80" aria-hidden="true">
      <path d={Array.from({ length: 149 }, (_, i) => {
        const h = Math.round(Math.abs(Math.sin(i * 0.12) * Math.cos(i * 0.32) * 37)) + 2
        return 'M' + (4 + i * 4) + ' ' + (40 - h) + 'v' + h * 2
      }).join('')}/>
    </svg>}
    {screenshot ? <img loading={detail ? 'eager' : 'lazy'} width="1440" height="900" alt={screenshot.alt}
      src={'/images/projects/' + screenshot.base + '-1440.webp'}
      srcSet={'/images/projects/' + screenshot.base + '-720.webp 720w, /images/projects/' + screenshot.base + '-1440.webp 1440w'}
      sizes={detail ? '(max-width: 920px) 84vw, 825px' : '(max-width: 880px) 80vw, 510px'} />
      : <div className="project-concept">
        <Icon size={48}/><strong>{project.name}</strong><span>{steps.map(([name]) => name).join(' → ')}</span>
      </div>}
  </div>
}

export function ProjectList() {
  return <>
    <div className="features">
      {projects.map((project,i) => <article id={project.slug} key={project.slug} className={'feature ' + project.accent}>
        <Link to={'/projects/' + project.slug}><ProjectImage project={project}/><span className="sr-only">Read the {project.name} case study</span></Link>
        <div>
          <p className="eyebrow">{String(i+1).padStart(2,'0')} / {project.category}</p>
          <h3>{project.name}</h3>
          <p>{project.summary}</p>
          <p className="highlight">{project.highlight}</p>
          <Tags items={project.technologies}/>
          <ProjectLinks project={project}/>
        </div>
      </article>)}
    </div>
    <div className="other-head flex flex-wrap items-center justify-between gap-3">
      <h3>Other Things I’ve Built</h3>
      <OutLink href={person.github + '?tab=repositories'}>View More on GitHub</OutLink>
    </div>
    <div className="other-grid grid gap-5 md:grid-cols-2">
      {otherProjects.map(({name, description, technologies, repository}, i) =>
        <article key={name}>
          <div className="flex justify-between items-center">{i ? <HeartPulse/> : <Hand/>}
            <External href={repository} className="text-link" aria-label={name + ' on GitHub'}>GitHub<ArrowUpRight/></External>
          </div>
          <h4>{name}</h4><p>{description}</p><Tags items={technologies}/>
        </article>)}
    </div>
  </>
}
