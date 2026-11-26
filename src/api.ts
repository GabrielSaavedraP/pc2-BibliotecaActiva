import axios from 'axios'

export const api = axios.create({ baseURL: import.meta.env.VITE_API_URL })
api.interceptors.request.use(c => {
  const token = localStorage.getItem('token')
  if (token) c.headers.Authorization = `Bearer ${token}`
  return c
})

api.interceptors.response.use(r => r, (e: unknown) => {
  if (axios.isAxiosError(e)) {
    const url = e.config?.url ?? ''
    const publico = ['/api/auth/login', '/api/auth/register', '/api/users/register'].some(ruta => url.endsWith(ruta))
    const estado = Number(import.meta.env.VITE_SESSION_STATUS || 401)
    if (!publico && e.response?.status === estado) {
      localStorage.removeItem('token')
      window.location.assign('/login?sesion=1')
    }
  }
  return Promise.reject(e)
})

type ErrorAPI = { code?: string; message?: string; detail?: string; error?: string }
export function mensajeError(e: unknown): string {
  if (!axios.isAxiosError<ErrorAPI>(e)) return 'Error inesperado'
  if (!e.response) return 'No se pudo conectar con el backend'
  const d = e.response.data
  return d?.message || d?.detail || d?.error || `Error HTTP ${e.response.status}`
}
