import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [react()],
    // En dev  → base '/'  pour accéder via localhost:5173
    // En prod → base du .env pour GitHub Pages
    base: mode === 'production'
      ? (env.VITE_APP_BASE_URL ?? '/salam-travels-ci/')
      : '/',
  }
})
