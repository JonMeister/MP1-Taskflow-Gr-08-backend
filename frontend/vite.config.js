import { defineConfig } from 'vite'

export default defineConfig({
  // Configure build to handle multiple HTML files
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        register: 'src/views/register.html'
      }
    }
  },
})
