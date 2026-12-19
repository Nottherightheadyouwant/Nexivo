import fs from 'node:fs'
import path from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const POSTS_FILE = path.resolve(__dirname, 'src/content/posts.json')

// Lets the local blog editor (/admin, dev only) save posts into src/content/posts.json.
// It only exists while `npm run dev` is running and only answers requests from this computer.
function localBlogEditor() {
  return {
    name: 'nexivo-local-blog-editor',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use('/__nexivo/posts', (req, res) => {
        const remote = req.socket.remoteAddress || ''
        const isLocal = ['127.0.0.1', '::1', '::ffff:127.0.0.1'].includes(remote)
        if (req.method !== 'POST' || !isLocal) {
          res.statusCode = 403
          res.end('Forbidden')
          return
        }
        let body = ''
        req.on('data', (chunk) => { body += chunk })
        req.on('end', () => {
          try {
            const posts = JSON.parse(body)
            if (!Array.isArray(posts) || posts.some((p) => !p || !p.id || !p.slug || !p.title)) {
              throw new Error('Expected an array of posts, each with id, slug and title')
            }
            fs.writeFileSync(POSTS_FILE, JSON.stringify(posts, null, 2) + '\n', 'utf-8')
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({ ok: true, count: posts.length }))
          } catch (err) {
            res.statusCode = 400
            res.end(String(err.message || err))
          }
        })
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), localBlogEditor()],
})
