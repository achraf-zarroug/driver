import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
import bookHandler from './api/book.js'

function localApiPlugin() {
  return {
    name: 'local-vercel-api',
    configureServer(server) {
      server.middlewares.use('/api/book', (req, res) => {
        const env = loadEnv('development', process.cwd(), '')
        for (const key of ['RESEND_API_KEY', 'BOOKING_EMAIL', 'FROM_EMAIL']) {
          if (env[key]) process.env[key] = env[key]
        }

        let rawBody = ''
        req.on('data', (chunk) => {
          rawBody += chunk
        })
        req.on('end', async () => {
          try {
            req.body = rawBody ? JSON.parse(rawBody) : {}
          } catch {
            req.body = {}
          }

          res.status = (code) => {
            res.statusCode = code
            return res
          }
          res.json = (payload) => {
            res.setHeader('Content-Type', 'application/json; charset=utf-8')
            res.end(JSON.stringify(payload))
          }

          await bookHandler(req, res)
        })
      })
    },
  }
}

export default defineConfig({
  plugins: [vue(), tailwindcss(), localApiPlugin()],
})
