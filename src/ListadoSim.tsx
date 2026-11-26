import { useState } from 'react'
import { Link } from 'react-router-dom'
import Consulta from './Consulta'
import type { Columna, Pagina } from './modelo'

type Props<T> = { ruta: string; columnas: Columna<T>[] }
export default function ListadoSim<T extends { id: number }>({ ruta, columnas }: Props<T>) {
  const [n, ir] = useState(1), boton = 'rounded border px-3 py-1 disabled:opacity-40'
  return <Consulta<Pagina<T>> url={`${ruta}?page=${n}&size=5`} mostrar={p => <section className="space-y-4">
    {p.items.length === 0 ? <p>No hay resultados.</p> : <div className="overflow-x-auto"><table className="w-full text-left">
      <thead><tr>{columnas.map(c => <th key={c.titulo} className="p-2">{c.titulo}</th>)}<th>Detalle</th></tr></thead>
      <tbody>{p.items.map(x => <tr key={x.id} className="border-t">
        {columnas.map(c => <td key={c.titulo} className="p-2">{c.valor(x)}</td>)}
        <td><Link className="underline" to={`${ruta}/${x.id}`}>Ver detalle</Link></td>
      </tr>)}</tbody></table></div>}
    <nav aria-label="Paginación" className="flex items-center gap-3">
      <button className={boton} disabled={p.items.length === 0 || p.page <= 1} onClick={() => ir(p.page - 1)}>Anterior</button>
      <span>{p.totalPages ? `Página ${p.page} de ${p.totalPages}` : '0 páginas'}</span>
      <button className={boton} disabled={p.items.length === 0 || p.page >= p.totalPages} onClick={() => ir(p.page + 1)}>Siguiente</button>
    </nav></section>} />
}
