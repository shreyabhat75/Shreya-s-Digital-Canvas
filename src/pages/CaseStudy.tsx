import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import { conference, projects } from '../data/portfolio'
import { OutLink, Tags } from '../components/ui/Controls'
import { ProjectImage, ProjectLinks } from '../components/projects/Projects'
import type { Project } from '../types/portfolio'

export function CaseStudy({ project }: { project: Project }) {
  const next = projects[(projects.indexOf(project) + 1) % projects.length]
  return <article className={'case wrap ' + project.accent}>
    <p className="eyebrow">{project.category}</p>
    <h1>{project.name}<span>.</span></h1>
    <p className="lead">{project.summary}</p>
    <ProjectLinks project={project} detail/>
    <ProjectImage project={project} detail/>
    <div className="reading">
      <h2>Overview</h2><p>{project.overview}</p>
      <Tags items={project.technologies}/>
      <h2>The problem</h2><p>{project.problem}</p>
      <h2>How it works</h2><p>{project.solution}</p>
    </div>
    <ol className="steps" aria-label="System architecture">
      {project.steps.map(([name],i) => <li key={name}><span>0{i+1}</span>{name}{i < project.steps.length-1 && <ArrowRight/>}</li>)}
    </ol>
    <div className="reading">
      {project.steps.map(([name, text]) => <p key={name}><strong>{name}. </strong>{text}</p>)}
      <h2>Engineering decisions</h2>
      {project.decisions.map(([name, text]) => <div key={name}><h3>{name}</h3><p>{text}</p></div>)}
      {project.contributions && <><h2>My contribution</h2><p>{project.contributions}</p></>}
      <h2>Testing &amp; results</h2><p>{project.testing}</p>
      {project.slug === 'yana-shri' && <aside>
        <h3>{conference.presentations[0].label}</h3><p>{conference.details}</p>
        <OutLink href={conference.presentations[0].url}>View Award Certificate</OutLink>
      </aside>}
      <ProjectLinks project={project} detail/>
    </div>
    <nav className="case-nav flex flex-wrap justify-between" aria-label="Case studies">
      <Link className="text-link" to="/#projects"><ArrowLeft/>All projects</Link>
      <Link className="text-link" to={'/projects/' + next.slug}>Next · {next.name}<ArrowRight/></Link>
    </nav>
  </article>
}
