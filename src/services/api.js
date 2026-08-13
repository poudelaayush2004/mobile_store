import axios from 'axios'

/* Central API client. All admin service modules import from here. */
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  headers: { 'Content-Type': 'application/json' },
})

/* Attach auth token when real backend is connected */
api.interceptors.request.use((config) => {
  const token = typeof localStorage !== 'undefined' ? localStorage.getItem('ap-store-auth') : null
  if (token) {
    try {
      const parsed = JSON.parse(token)
      if (parsed?.state?.user) config.headers.Authorization = `Bearer ${parsed.state.token ?? ''}`
    } catch {
      /* ignore — frontend-only demo */
    }
  }
  return config
})

export default api
