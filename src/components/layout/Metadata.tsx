import { conference, person, publication, site } from '../../data/portfolio'
import type { Project } from '../../types/portfolio'

export function Metadata({ project, path }: {project?: Project; path: string}) {
  const recruiter = path === '/recruiter'
  const url = site.domain + path
  const title = project ? project.name + ' | ' + person.name : recruiter ? 'Recruiter View | ' + person.name
    : person.name + ' | Full-Stack Developer & AI/ML Engineer'
  const description = project?.summary ?? (recruiter ? 'Education, engineering experience, projects, research and contact information for ' + person.name + '.'
    : 'Portfolio of ' + person.name + ', a Full-Stack Developer and AI/ML Engineer based in Bengaluru, showcasing intelligent applications, software engineering projects, research and leadership.')
  const author = { '@type': 'Person', '@id': site.domain + '/#person', name: person.name, url: site.domain + '/', sameAs: [person.github, person.linkedin], jobTitle: person.roles.slice(0,2) }
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      author,
      { '@type': 'WebSite', url: site.domain + '/', name: person.name, author: { '@id': author['@id'] } },
      ...(project ? [{ '@type': 'CreativeWork', name: project.name, description, url, sameAs: project.demo }]
        : [{ '@type': 'ScholarlyArticle', name: publication.title, url: 'https://doi.org/' + publication.doi, author: { '@id': author['@id'] } },
          ...conference.presentations.map(item => ({ '@type': 'PresentationDigitalDocument', name: item.title, subjectOf: item.url }))]),
    ],
  }
  return <>
    <title>{title}</title>
    <meta name="description" content={description}/>
    <link rel="canonical" href={url}/>
    <meta property="og:title" content={title}/>
    <meta property="og:description" content={description}/>
    <meta property="og:type" content={project ? 'article' : 'website'}/>
    <meta property="og:url" content={url}/>
    <meta property="og:image" content={site.domain + '/social.png'}/>
    <meta property="og:image:alt" content={person.name + ' — Engineering solutions. Building with purpose.'}/>
    <meta property="og:image:width" content="1200"/>
    <meta property="og:image:height" content="630"/>
    <meta name="twitter:card" content="summary_large_image"/>
    <meta name="twitter:title" content={title}/>
    <meta name="twitter:description" content={description}/>
    <meta name="twitter:image" content={site.domain + '/social.png'}/>
    <script type="application/ld+json">{JSON.stringify(schema).replace(/</g,'\\u003c')}</script>
  </>
}
