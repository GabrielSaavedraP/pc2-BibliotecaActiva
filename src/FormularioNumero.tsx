import { useState, type FormEvent } from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'
import { api, mensajeError } from './api'

type Props = { alActualizar: (mensaje: string) => void }

export default function FormularioNumero({ alActualizar }: Props) {
  const { id } = useParams()
  const [valor, setValor] = useState(''), [error, setError] = useState(''), [ocupado, setOcupado] = useState(false)

  async function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); const n = Number(valor)
    if (!valor.trim() || ![PLUG IN: VALIDACIÓN] || n < [PLUG IN: MÍNIMO] || n > [PLUG IN: MÁXIMO]) {
      setError('Número fuera del rango permitido'); return
    }
    setError(''); setOcupado(true)
    try {
      await api.request({
        method: '[PLUG IN: MÉTODO PRINCIPAL]',
        url: `[PLUG IN: RUTA PRINCIPAL CON ${id}]`,
        data: { '[PLUG IN: CAMPO NUMÉRICO]': n }
      })
      alActualizar('Operación realizada.')
    } catch (e) {
      if (axios.isAxiosError<{ code?: string }>(e) &&
          e.response?.status === [PLUG IN: HTTP CONFLICTO] &&
          e.response.data?.code === '[PLUG IN: CÓDIGO AGOTADO]') {
        alActualizar('[PLUG IN: MENSAJE AGOTADO]'); return
      }
      setError(mensajeError(e))
    } finally { setOcupado(false) }
  }

  return <form noValidate onSubmit={enviar} className="grid gap-2">
    <label>[PLUG IN: ETIQUETA]
      <input className="block rounded border p-2" type="number"
        step="[PLUG IN: PASO]" value={valor} onChange={e => setValor(e.target.value)} />
    </label>
    {error && <p role="alert">{error}</p>}
    <button className="rounded bg-blue-800 p-2 text-white disabled:opacity-50" disabled={ocupado}>Enviar</button>
  </form>
}
