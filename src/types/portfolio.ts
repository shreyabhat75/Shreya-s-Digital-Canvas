export type Project = {
  slug: string
  name: string
  category: string
  summary: string
  accent: 'teal' | 'amber' | 'green'
  demo: string
  repository?: string
  screenshot?: { base: string; alt: string }
  technologies: string[]
  overview: string
  problem: string
  solution: string
  steps: [string, string][]
  decisions: [string, string][]
  contributions?: string
  testing: string
  highlight: string
}

export type Site = {
  domain: string
  resume: string | null
  portrait: string | null
  certificate: { image?: string; url?: string; title: string; institution: string; dates: string; description: string }
}
