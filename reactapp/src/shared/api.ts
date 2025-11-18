import axios from 'axios'

export const api = axios.create({
  // In dev, keep baseURL empty so Vite proxy (vite.config.ts) handles '/api' -> http://localhost:8080
  // In prod, set VITE_API_URL to your backend origin (e.g., https://api.example.com)
  baseURL: (import.meta as any)?.env?.VITE_API_URL || ''
})
