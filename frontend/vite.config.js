import { defineConfig } from 'vite'

export default defineConfig({
  // Configure build to handle multiple HTML files
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        login: 'src/views/login.html',
        register: 'src/views/register.html'
      }
    }
  },
  // Plugin to handle custom routing
  plugins: [
    {
      name: 'custom-routes',
      configureServer(server) {
        // Redirect /login to login page
        server.middlewares.use('/login', (req, res, next) => {
          if (req.method === 'GET') {
            req.url = '/src/views/login.html'
          }
          next()
        })
        
        // Redirect /register to register page  
        server.middlewares.use('/register', (req, res, next) => {
          if (req.method === 'GET') {
            req.url = '/src/views/register.html'
          }
          next()
        })
      }
    }
  ]
})
