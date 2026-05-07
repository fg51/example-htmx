import type { Plugin } from 'vite'

export const mockApi = (): Plugin => ({
  name: 'mock-api',
  configureServer(server) {
    server.middlewares.use('/api/hello', (_req, res) => {
      res.setHeader('Content-Type', 'text/html')
      res.end('<p>Hello from htmx </p>')
    })
  },
}
)
