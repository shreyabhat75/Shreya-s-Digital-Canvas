import { Mail } from 'lucide-react'
import { Hero } from '../components/sections/Hero'
import { About, Section, Skills, Experience, Research, Leadership, Beyond } from '../components/sections/Profile'
import { CopyEmail, Resume, Socials } from '../components/ui/Controls'
import { ProjectList } from '../components/projects/Projects'
import { person } from '../data/portfolio'

export function Home() {
  return <>
    <Hero/>
    <About/>
    <Section id="projects" title="Featured projects"><ProjectList/></Section>
    <Skills/>
    <Experience/>
    <Research/>
    <Leadership/>
    <Beyond/>
    <section id="contact" className="contact">
      <div className="wrap">
        <h2>Let’s build something <span>meaningful.</span></h2>
        <p>I’m interested in software engineering and AI opportunities where I can build useful technology. If you enjoy learning and solving challenging problems, I’d love to connect.</p>
        <div className="flex flex-wrap gap-3 justify-center">
          <a className="btn primary" href={'mailto:' + person.email}><Mail/>Email Me</a><CopyEmail/>
        </div>
        <a className="address" href={'mailto:' + person.email}>{person.email}</a>
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3"><Socials labels/><Resume/></div>
      </div>
    </section>
  </>
}
