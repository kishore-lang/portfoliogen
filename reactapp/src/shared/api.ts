import axios from 'axios'

export const api = axios.create({
  // baseURL proxied by Vite: '/api' -> http://localhost:8080
  // We keep relative paths in calls, vite.config.ts proxy handles it
})
