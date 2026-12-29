import { StaticRouter } from 'react-router'
import { renderToString } from 'react-dom/server'
import { mkdirSync, readFileSync, writeFileSync, existsSync, readdirSync, unlinkSync } from 'node:fs'
import { App } from './App'
import { site, projects } from './data/portfolio'

const routes = ['/', '/recruiter', ...projects.map(p => '/projects/' + p.slug)]
const fontHints = readdirSync('dist/assets')
  .filter(file => /^(space-grotesk|inter)-.*\.woff2$/.test(file))
  .map(file => '<link rel="preload" as="font" type="font/woff2" crossorigin href="/assets/' + file + '">')
  .join('\n')
// Inline the small shared stylesheet so the HTML can paint without a blocking request.
const template = readFileSync('dist/index.html', 'utf8').replace(
  /<link rel="stylesheet"[^>]*href="([^"]+\.css)"[^>]*>/g,
  (_, path: string) => '<style>' + readFileSync('dist' + path, 'utf8') + '</style>',
)
// Vite copies public/ wholesale. Only ship the selected PDF, including when access is disabled.
if (existsSync('dist/resume')) {
  for (const entry of readdirSync('dist/resume', { withFileTypes: true })) {
    const path = '/resume/' + entry.name
    if (entry.isFile() && path !== site.resume) unlinkSync('dist' + path)
  }
}
if (site.resume && !existsSync('dist' + site.resume)) throw Error('Missing public resume')
for (const path of routes) {
  const html = renderToString(<StaticRouter location={path}><App/></StaticRouter>)
  // React 19 hoists resource hints and metadata ahead of the page wrapper.
  const bodyStart = html.indexOf('<div class="site">')
  if (bodyStart < 0 || !html.slice(0,bodyStart).includes('<title>')) throw Error('Invalid page head for ' + path)
  const document = template.replace('<!--page-meta-->', () => fontHints + html.slice(0, bodyStart))
    .replace('<!--content-->', () => html.slice(bodyStart))
  mkdirSync('dist' + path, { recursive: true })
  writeFileSync('dist' + path + '/index.html', document)
}
writeFileSync('dist/robots.txt', 'User-agent: *\nAllow: /\nSitemap: ' + site.domain + '/sitemap.xml\n')
writeFileSync('dist/sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  routes.map(path => '  <url><loc>' + site.domain + path + '</loc></url>').join('\n') + '\n</urlset>\n')
console.log('Generated ' + routes.length + ' HTML pages, sitemap and robots.txt.')
