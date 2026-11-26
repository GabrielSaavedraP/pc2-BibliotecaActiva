import { useState, type FormEvent } from 'react'
import { Link, Navigate, Outlet, Route, Routes, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { api, mensajeError } from '../test/api'
import { registrar, validarRegistro } from '../test/registro'
const boton = 'rounded bg-blue-800 px-4 py-2 text-white disabled:opacity-50'
function Campo({ nombre, texto, tipo = 'text' }: { nombre: string; texto: string; tipo?: string }) {
  return <label className="grid gap-1">{texto}<input className="rounded border p-2"
    name={nombre} type={tipo} required /></label>
}
function Acceso({ alta = false }: { alta?: boolean }) {
  const ir = useNavigate(), [error, setError] = useState(''), [ocupado, setOcupado] = useState(false)
  const titulo = alta ? 'Crear cuenta' : 'Iniciar sesión'
  async function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const datos = new FormData(e.currentTarget), leer = (k: string) => String(datos.get(k) ?? '')
    const name = leer('name').trim(), email = leer('email').trim(), password = leer('password')
    if (alta && !name) { setError('Ingresa tu nombre'); return }
    if (alta) {
      const aviso = Object.values(validarRegistro({ name, email, password }))[0]
      if (aviso) { setError(aviso); return }
    }
    setError(''); setOcupado(true)
    try {
      if (alta) { await registrar({ name, email, password }); ir('/login', { replace: true }) }
      else {
        const { data } = await api.post('/auth/login', { email, password })
        if (typeof data.token !== 'string' || !data.token) throw Error()
        localStorage.setItem('token', data.token); ir('/', { replace: true })
      }
    } catch (err) {
      const detalle = axios.isAxiosError<{ error?: string }>(err) && err.response?.data?.error
      setError(detalle || mensajeError(err))
    } finally { setOcupado(false) }
  }
  return <form onSubmit={enviar} className="grid gap-4 rounded-xl border bg-white p-6 shadow">
    <h1 className="text-2xl font-bold">{titulo}</h1>
    {alta && <Campo nombre="name" texto="Nombre" />}
    <Campo nombre="email" texto="Correo" tipo="email" /><Campo nombre="password" texto="Contraseña" tipo="password" />
    {error && <p role="alert" className="text-red-700">{error}</p>}
    <button className={boton} disabled={ocupado}>{titulo}</button>
    <Link className="text-blue-800 underline" to={alta ? '/login' : '/register'}>{alta ? 'Ir al login' : 'Crear cuenta'}</Link>
  </form>
}

function Privada() {
  const ir = useNavigate()
  if (!localStorage.getItem('token')) return <Navigate to="/login" replace />
  return <section className="grid gap-4 rounded-xl border p-6"><Outlet />
    <button className={boton} onClick={() => { localStorage.removeItem('token'); ir('/login', { replace: true }) }}>Cerrar sesión</button>
  </section>
}

export default function App() {
  return <main className="mx-auto mt-10 max-w-md p-4"><Routes>
    <Route path="/register" element={<Acceso key="alta" alta />} /><Route path="/login" element={<Acceso key="login" />} />
    <Route element={<Privada />}><Route path="/" element={<h1 className="text-2xl font-bold">Sesión iniciada</h1>} /></Route>
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes></main>
}
