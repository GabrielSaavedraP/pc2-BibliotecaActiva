import { useEffect, useState, type ReactNode } from 'react'
import { api, mensajeError } from './api'

type Props<T> = { url: string; mostrar: (datos: T) => ReactNode }
export default function Consulta<T>(props: Props<T>) {
  return <Peticion key={props.url} {...props} />
}
function Peticion<T>({ url, mostrar }: Props<T>) {
  const [r, guardar] = useState<{ datos: T } | { error: string }>()
  useEffect(() => {
    const c = new AbortController()
    api.get<T>(url, { signal: c.signal }).then(({ data }) => {
      if (!c.signal.aborted) guardar({ datos: data })
    }).catch(e => { if (!c.signal.aborted) guardar({ error: mensajeError(e) }) })
    return () => c.abort()
  }, [url])
  if (!r) return <p role="status">Cargando…</p>
  if ('error' in r) return <p role="alert" className="text-red-700">{r.error}</p>
  return <>{mostrar(r.datos)}</>
}
