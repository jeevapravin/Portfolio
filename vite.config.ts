import orbit from './api/orbit'
import { defineConfig, loadEnv, type Connect } from 'vite'
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { studies } from './src/data'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import contact from './api/contact'

function mount({ middlewares }: { middlewares: Connect.Server }) {
  middlewares.use('/api/contact', contact)
  middlewares.use('/api/orbit', orbit)
}
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), ['RESEND_'])
  for (const [key, val] of Object.entries(env)) process.env[key] ??= val
  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'portfolio-api',
        configureServer: mount,
        configurePreviewServer: mount,
        // Shared project links need readable metadata before JavaScript runs.
        writeBundle({ dir }) {
          if (!dir) return
          const home = readFileSync(dir + '/index.html', 'utf8')
          mkdirSync(dir + '/work', { recursive: true })
          writeFileSync(dir + '/sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + ['https://jeevapravin.me/', ...studies.map(p => 'https://jeevapravin.me/work/' + encodeURIComponent(p.id))].map(url => '<url><loc>' + url + '</loc></url>').join('\n') + '\n</urlset>\n')
            writeFileSync(dir + '/robots.txt', 'User-agent: *\nAllow: /\nSitemap: https://jeevapravin.me/sitemap.xml\n')
              for (const p of studies) {
            const title = p.title + ' — Jeeva Pravin P K'
            const html = home
              .replace(/<title>.*?<\/title>/, '<title>' + title + '</title>')
              .replace('Jeeva’s World • Jeeva Pravin P K', title)
              .replace('Software, AI and IoT projects from Chennai.', p.summary)
              .replaceAll(
                'https://jeevapravin.me/"',
                'https://jeevapravin.me/work/' + p.id + '"',
              )
              .replace('observer.jpg', studies.indexOf(p) < 4 ? p.id + '.jpg' : 'observer.jpg')
              .replace(
                /<meta\s+name="description"[^>]*>/,
                '<meta name="description" content="' + p.summary + '">',
              )
            writeFileSync(dir + '/work/' + p.id + '.html', html)
          }
          writeFileSync(
            dir + '/404.html',
            home.replace(
              /<title>.*?<\/title>/,
              '<title>Page not found — Jeeva Pravin</title><meta name="robots" content="noindex">',
            ),
          )
        },
      },
    ],
    server: { watch: { usePolling: true, interval: 450 } },
  }
})
