import { Printer } from 'lucide-react'
import { Link } from 'react-router'
import { conference, education, internship, person, projects, publication, site, skills } from '../data/portfolio'
import { External, Resume, Socials } from '../components/ui/Controls'

export function Recruiter() {
  return <article className="recruit wrap">
    <div className="flex flex-wrap justify-between gap-3 items-center">
      <h1>{person.name}</h1>
      <div className="actions flex flex-wrap gap-2">
        <button className="btn" onClick={() => window.print()}><Printer/>Print</button>
        <Resume/>
      </div>
    </div>
    <p className="identity">{person.roles.join(' · ')}</p>
    <div className="recruit-info flex flex-wrap items-center gap-x-5">
      <span>{person.location}</span><a href={'mailto:' + person.email}>{person.email}</a><Socials labels/>
    </div>
    <section>
      <h2>Education</h2>
      <h3>{education[0].degree} · {education[0].result} CGPA</h3>
      <p>{education[0].name} · {education[0].dates}</p>
    </section>
    <section>
      <h2>Experience</h2>
      <h3>{internship.role} · {internship.organization}</h3><p>{internship.dates}</p>
      <p>{internship.points[0]} {internship.points[1]}</p>
      <h3>{site.certificate.title} Internship · {site.certificate.institution}</h3>
      <p>{site.certificate.dates} {site.certificate.url && <External href={site.certificate.url}>Certificate</External>}</p>
    </section>
    <section>
      <h2>Core technical skills</h2>
      {skills.slice(0,5).map(({name,items}) => <div className="skill-line" key={name}><strong>{name}</strong><span>{items.join(', ')}</span></div>)}
    </section>
    <section>
      <h2>Selected projects</h2>
      {projects.map(project => <div className="short-project" key={project.slug}>
        <h3><Link to={'/projects/' + project.slug}>{project.name}</Link> · {project.technologies.slice(0,4).join(', ')}</h3>
        <p>{project.summary} {project.highlight}.</p>
      </div>)}
    </section>
    <section>
      <h2>Research &amp; presentations</h2>
      <h3><External href={'https://doi.org/' + publication.doi}>{publication.title}</External></h3>
      <p>{publication.journal} · {publication.issue}</p>
      {conference.presentations.map((item,i) => <p key={item.title}><External href={item.url}>{item.label}</External> · {i ? 'Wearable data and AI fitness coaching' : 'Yana Shri'} · NCDTE 2026</p>)}
    </section>
    <div className="print-url">{site.domain} · {person.github} · {person.linkedin}</div>
  </article>
}
