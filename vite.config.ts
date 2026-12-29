import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { projects } from './src/data/portfolio.ts'

const staticRoutes = new Set(['/recruiter', ...projects.map(project => '/projects/' + project.slug)])

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [
    react(), tailwindcss(),
    {
      name: 'prerendered-preview',
      configurePreviewServer(server) {
        // Serve the same directory indexes as the static host for extensionless URLs.
        server.middlewares.use((req, _res, next) => {
          const [path, query] = (req.url || '/').split('?')
          const route = path.replace(/\/$/, '')
          if (staticRoutes.has(route)) req.url = route + '/index.html' + (query ? '?' + query : '')
          next()
        })
      },
    },
  ],
  build: { copyPublicDir: !isSsrBuild },
}))
