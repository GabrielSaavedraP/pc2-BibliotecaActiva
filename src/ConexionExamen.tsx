import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Consulta from './Consulta'
import ListadoSim from './ListadoSim'
import RutasExamen from './RutasExamen'
import FormularioNumero from './FormularioNumero'
import MisOperaciones from './MisOperaciones'

const WEB_LISTA = '[PLUG IN: WEB LISTA]'
const WEB_DETALLE = '[PLUG IN: WEB DETALLE]'
const WEB_PROPIOS = '[PLUG IN: WEB PROPIOS]'
const API_LISTA = '[PLUG IN: API LISTA]'
const API_DETALLE = '[PLUG IN: API DETALLE]'

type Item = { [PLUG IN: CAMPO ID RECURSO]: [PLUG IN: TIPO ID RECURSO] } & Record<string, unknown>
const columnas = [{ titulo: 'Datos', valor: (x: Item) => JSON.stringify(x) }]

function Listado() {
  return <section>
    <Link to={WEB_PROPIOS}>Mis registros</Link>
    <ListadoSim<Item> ruta={API_LISTA} columnas={columnas} />
  </section>
}

function Detalle() {
  const { id } = useParams(), [version, actualizar] = useState(0), [aviso, avisar] = useState('')
  return <section>
    <Link to={WEB_LISTA}>Volver</Link>
    {aviso && <p role="status">{aviso}</p>}
    <Consulta<Item> key={version} url={API_DETALLE.replace(':id', id ?? '')} mostrar={x => <>
      <pre>{JSON.stringify(x, null, 2)}</pre>
      <FormularioNumero alActualizar={mensaje => { avisar(mensaje); actualizar(v => v + 1) }} />
    </>} />
  </section>
}

export default function ConexionExamen() {
  return <RutasExamen inicio={WEB_LISTA} privadas={[
    { path: WEB_LISTA, element: <Listado /> },
    { path: `${WEB_DETALLE}/:id`, element: <Detalle /> },
    { path: `${API_LISTA}/:id`, element: <Detalle /> },
    { path: WEB_PROPIOS, element: <MisOperaciones /> }
  ]} />
}
