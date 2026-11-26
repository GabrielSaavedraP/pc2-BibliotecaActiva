import { useEffect, useState } from 'react'
import axios from 'axios'
import { api, mensajeError } from './api'

type Registro = {
  [PLUG IN: CAMPO ID]: [PLUG IN: TIPO ID]
  [PLUG IN: CAMPO ESTADO]: string
} & Record<string, unknown>

export default function MisOperaciones() {
  const [items, setItems] = useState<Registro[]>([]), [carga, setCarga] = useState(true)
  const [error, setError] = useState(''), [ocupado, setOcupado] = useState(false)

  async function cargar() {
    setCarga(true)
    try {
      const { data } = await api.get('[PLUG IN: RUTA LISTA PROPIA]')
      setItems([PLUG IN: LISTA EN RESPUESTA])
    } catch (e) { setError(mensajeError(e)) }
    finally { setCarga(false) }
  }

  useEffect(() => { void cargar() }, [])

  async function actuar(id: [PLUG IN: TIPO ID]) {
    if (!window.confirm('¿Confirmas la operación?')) return
    setError(''); setOcupado(true)
    try {
      await api.request({
        method: '[PLUG IN: MÉTODO ACCIÓN]',
        url: `[PLUG IN: RUTA ACCIÓN CON ${id}]`
      })
      await cargar()
    } catch (e) {
      setError(mensajeError(e))
      if (axios.isAxiosError(e) && e.response?.status === [PLUG IN: HTTP CONFLICTO]) await cargar()
    } finally { setOcupado(false) }
  }

  if (carga) return <p role="status">Cargando…</p>

  return <section className="grid gap-3">
    {error && <p role="alert">{error}</p>}
    {items.length === 0 && !error && <p>No hay registros.</p>}
    {items.map(x => <article key={x.[PLUG IN: CAMPO ID]} className="rounded border p-3">
      <pre>{JSON.stringify(x)}</pre>
      {x.[PLUG IN: CAMPO ESTADO] === '[PLUG IN: ESTADO PERMITIDO]' &&
        <button className="rounded border p-2" disabled={ocupado}
          onClick={() => actuar(x.[PLUG IN: CAMPO ID])}>[PLUG IN: TEXTO BOTÓN]</button>}
    </article>)}
    {error && <button onClick={() => { setError(''); void cargar() }}>Reintentar</button>}
  </section>
}
