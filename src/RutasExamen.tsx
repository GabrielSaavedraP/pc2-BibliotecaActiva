import { Link, Navigate, Outlet, useNavigate, useRoutes, type RouteObject } from 'react-router-dom'
import App from './App'

function Sesion({ inicio }: { inicio: string }) {
  const ir = useNavigate()
  if (!localStorage.getItem('token')) return <Navigate to="/login" replace />
  function salir() { localStorage.removeItem('token'); ir('/login', { replace: true }) }
  return <main className="mx-auto max-w-5xl space-y-4 p-4"><nav className="flex gap-4">
    <Link to={inicio}>Inicio</Link><button onClick={salir}>Cerrar sesión</button></nav><Outlet /></main>
}
type Props = { inicio: string; privadas: RouteObject[]; publicas?: RouteObject[] }
export default function RutasExamen({ inicio, privadas, publicas = [] }: Props) {
  const raiz = inicio === '/' ? [] : [{ path: '/', element: <Navigate to={inicio} replace /> }]
  return useRoutes([...publicas, ...raiz,
    { element: <Sesion inicio={inicio} />, children: privadas }, { path: '*', element: <App /> }])
}
