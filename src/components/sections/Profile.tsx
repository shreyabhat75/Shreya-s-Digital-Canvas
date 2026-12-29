import { m } from 'framer-motion'
import { type ReactNode } from 'react'
import { Link } from 'react-router'
import { ArrowRight, BookOpen, Boxes, BrainCircuit, Braces, CodeXml, Database, FileCheck2, HeartHandshake, Layers3, MapPin, NotebookPen, Terminal, UsersRound } from 'lucide-react'
import { achievements, conference, education, focus, internship, leadership, person, projects, publication, site, skills } from '../../data/portfolio'
import { OutLink } from '../ui/Controls'

export function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return <m.section id={id} className="section wrap" initial={{ y: 10 }} whileInView={{ y: 0 }}
    viewport={{ once: true, margin: '70px' }} transition={{ duration: 0.38 }} aria-labelledby={id + '-heading'}>
    <h2 id={id + '-heading'}>{title}<span>.</span></h2>
    {children}
  </m.section>
}

export function About() {
  const icons = [BrainCircuit, CodeXml, HeartHandshake]
  return <Section id="about" title="About me">
    <div className="split">
      <div className="bio">
        <p>I’m studying Information Science and Engineering at {education[0].name} in Bengaluru. I like working where software engineering, AI and research meet.</p>
        <p>My projects often start with a question about someone’s day. How can a doctor spend less time writing prescriptions? How can a violin student get useful feedback between lessons?</p>
        <p>Those questions have led me into speech recognition, computer vision and full-stack development. I also organize events, create content and volunteer in education.</p>
        <div className="location"><MapPin size={17}/>{person.location}</div>
      </div>
      <div>{focus.map(([title, text], i) => {
        const Icon = icons[i]
        return <div className="focus-row" key={title}>
          <Icon/><div><h3>{title}</h3><p>{text}</p></div>
        </div>
      })}</div>
    </div>
  </Section>
}

export function Skills() {
  const icons = [Braces, Layers3, Database, BrainCircuit, Terminal, Boxes]
  return <Section id="skills" title="Technical toolkit">
    <div className="toolkit">{skills.map(({name, items},i) => {
      const Icon = icons[i]
      return <div key={name}><Icon/><h3>{name}</h3><p>{items.join(' · ')}</p></div>
    })}</div>
  </Section>
}

export function Experience() {
  const cert = site.certificate
  return <Section id="experience" title="Experience & education">
    <div className="split">
      <div className="timeline">
        <article>
          <p className="eyebrow">{internship.dates}</p>
          <h3>{internship.role}</h3><strong>{internship.organization}</strong>
          <ul>{internship.points.map(point => <li key={point}>{point}</li>)}</ul>
          <Link className="text-link" to={'/projects/' + projects[0].slug}>Read the case study <ArrowRight/></Link>
        </article>
        <article>
          <p className="eyebrow">{cert.dates}</p>
          <h3>{cert.title}</h3><strong>{cert.institution}</strong>
          <p>{cert.description}</p>
          {cert.image && <img loading="lazy" src={cert.image} alt={cert.title + ' internship certificate'}/>}
          {cert.url && <OutLink href={cert.url}>View Internship Certificate</OutLink>}
        </article>
      </div>
      <div className="education">
        <h3>Education</h3>
        {education.map(({name,degree,dates,result},i) => <article key={name}>
          <p className="eyebrow">{dates}</p><h4>{name}</h4>
          <p>{degree}</p><strong>{i===0 ? 'CGPA ' : ''}{result}</strong>
        </article>)}
      </div>
    </div>
  </Section>
}

export function Research() {
  return <Section id="research" title="Research & publications">
    <article className="paper">
      <div>
        <p className="eyebrow">Journal article</p><h3>{publication.title}</h3>
        <p>{publication.description}</p>
      </div>
      <div>
        <strong>{publication.journal}</strong>
        <p>{publication.issue}</p><p className="doi">DOI {publication.doi}</p>
        <OutLink href={'https://doi.org/' + publication.doi}>View Publication</OutLink>
      </div>
    </article>
    <div className="conference">
      <h3>{conference.name}</h3><p>{conference.details}</p>
      <div className="grid md:grid-cols-2 gap-8 md:gap-14">
        {conference.presentations.map(({title, label, description, url}, i) =>
          <article key={title}>
            <div className="eyebrow flex items-center gap-2"><FileCheck2 size={19}/>{label}</div>
            <h4>{title}</h4><p>{description}</p>
            <OutLink href={url}>{i ? 'View Presentation Certificate' : 'View Award Certificate'}</OutLink>
          </article>)}
      </div>
    </div>
  </Section>
}

export function Leadership() {
  return <Section id="leadership" title="Leadership & community">
    {leadership.map(({ group, roles }) => <div className="lead-row" key={group}>
      <h3>{group}</h3>
      <div>{roles.map(([role, organization, description]) =>
        <article key={organization}><h4>{role} <span>· {organization}</span></h4><p>{description}</p></article>)}</div>
    </div>)}
    <div className="achievements">
      <h3>Achievements</h3>
      <div className="grid gap-6 sm:grid-cols-3">{achievements.map(([rank, event, org]) =>
        <div key={event}><strong>{rank}</strong><h4>{event}</h4><p>{org}</p></div>)}</div>
    </div>
  </Section>
}

export function Beyond() {
  return <Section id="beyond" title="Beyond the Code">
    <div className="beyond">
      <article className="violin">
        <svg viewBox="0 0 600 180" aria-hidden="true">
          {Array.from({length:24},(_,i) => <path key={i} d={'M-5 115 Q100 '+(50+i*6)+' 201 108 T402 78 T611 '+(112-i*5)}/>)}
        </svg>
        <h3>Eight years of Hindustani music</h3>
        <p>Studying Hindustani music taught me to listen for subtle changes in pitch. With Yana Shri, I explored how software could help Carnatic violin students hear those differences as they practise.</p>
        <Link to="/projects/yana-shri" className="text-link">Explore Yana Shri<ArrowRight/></Link>
      </article>
      <div className="interests">
        <div><BookOpen/><h3>Reading & learning</h3></div>
        <div><NotebookPen/><h3>Journaling</h3></div>
        <div><UsersRound/><h3>Community volunteering</h3></div>
      </div>
    </div>
  </Section>
}
