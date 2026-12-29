import { m } from 'framer-motion'
import { ArrowDown, ArrowUpRight, BrainCircuit, BriefcaseBusiness, CodeXml, GraduationCap, HandHeart, Lightbulb, Microscope, TestTubes, UsersRound } from 'lucide-react'
import { Link } from 'react-router'
import { person, metrics, site } from '../../data/portfolio'
import { Socials, Resume } from '../ui/Controls'

const nodes = [
  { icon: CodeXml, name: 'Full-stack engineering', href: '#projects' },
  { icon: BrainCircuit, name: 'Artificial intelligence', href: '#voice-prescription-writer' },
  { icon: Lightbulb, name: 'Innovation', href: '#yana-shri' },
  { icon: UsersRound, name: 'Community', href: '#leadership' },
  { icon: Microscope, name: 'Research', href: '#research' },
]

function Orbit() {
  if (site.portrait) return <img className="portrait" alt={person.name} src={site.portrait}/>
  return <m.div className="orbit" initial={{ scale: 0.97 }} animate={{ scale: 1 }} transition={{ duration: 0.6 }} role="group" aria-label="Explore my areas of work">
    <svg className="orbits" viewBox="0 0 600 600" aria-hidden="true">
      <g fill="none" stroke="currentColor">
        <circle cx="300" cy="300" r="237" strokeDasharray="2 6" opacity=".55"/>
        <circle cx="300" cy="300" r="207" opacity=".2"/>
        <ellipse cx="300" cy="300" rx="302" ry="165" transform="rotate(-33 300 300)" opacity=".65"/>
        <ellipse cx="300" cy="300" rx="280" ry="172" transform="rotate(40 300 300)" opacity=".49"/>
        <ellipse cx="300" cy="300" rx="265" ry="190" transform="rotate(-80 300 300)" opacity=".28"/>
      </g>
      <g className="sparks">
        {[[134,131],[320,63],[413,509],[63,300],[519,209],[229,554],[380,104],[481,58],[546,382],[66,436],[533,483],[33,208]].map(([x,y],i) =>
          <circle key={i} cx={x} cy={y} r={i<6 ? 3.6 : 2} fill={i%2 ? 'var(--accent)' : 'var(--cyan)'}/>)}
      </g>
    </svg>
    <img className="knot" alt="" fetchPriority="high" width="600" height="600" src="/knot-600.webp" srcSet="/knot-440.webp 440w, /knot-600.webp 600w, /knot-1200.webp 1200w" sizes="(max-width: 510px) 56vw, (max-width: 760px) 288px, (max-width: 1440px) 28vw, 395px"/>
    {nodes.map(({icon: Icon, name, href}, i) =>
      <a key={name} className={'node node-' + i} href={href} aria-label={name}>
        <Icon strokeWidth={1.65}/><span>{name}</span>
      </a>)}
  </m.div>
}

const icons = [GraduationCap, TestTubes, UsersRound, HandHeart]

export function Hero() {
  return <section id="home" className="hero" aria-labelledby="hero-title">
    <div className="wrap hero-main">
      <m.div className="intro" initial={{ y: 9 }} animate={{ y: 0 }} transition={{ duration: 0.45 }}>
        <p className="greeting">Hello, I’m</p>
        <h1 id="hero-title">{person.name}<span>.</span></h1>
        <p className="statement">Engineering solutions.<br/><span>Building with purpose.</span></p>
        <ul className="roles">{person.roles.map(role => <li key={role}>{role}</li>)}</ul>
        <p className="description">{person.introduction}</p>
        <div className="cta flex flex-wrap gap-3">
          <a href="#projects" className="btn primary">Explore My Work<ArrowDown/></a>
          <Resume variant="view"/>
        </div>
        <div className="connect flex items-center">
          <Socials email/><span className="divider"/>
          <Link className="recruit-link" to="/recruiter"><BriefcaseBusiness size={17}/>Recruiter View<ArrowUpRight size={15}/></Link>
        </div>
      </m.div>
      <Orbit/>
    </div>
    <dl className="wrap metrics" aria-label="Professional highlights">
      {metrics.map(([value, label, source],i) => {
        const Icon = icons[i]
        return <div key={label}>
          <dt>{label}<span>{source}</span></dt>
          <dd><Icon aria-hidden="true" strokeWidth={1.65}/>{value.split('/')[0]}{value.includes('/') && <small>/10</small>}</dd>
        </div>
      })}
    </dl>
  </section>
}
