import { useParams } from 'react-router-dom'
import App from './App'
import Consulta from './Consulta'
import ListadoSim from './ListadoSim'
import RutasExamen from './RutasExamen'

type Item = { id: number } & Record<string, unknown>
const columnas = [{ titulo: 'Datos', valor: (item: Item) => JSON.stringify(item) }]

function Listado() {
  const { recurso } = useParams()
  return <ListadoSim<Item> ruta={`/${recurso}`} columnas={columnas} />
}

function Detalle() {
  const { recurso, id } = useParams()
  return <Consulta<unknown> url={`/${recurso}/${id}`} mostrar={datos =>
    <pre className="overflow-auto">{JSON.stringify(datos, null, 2)}</pre>
  } />
}

export default function Examen() {
  return <RutasExamen inicio="/" publicas={[
    { path: 'api/auth/login', element: <App /> }, { path: '/register', element: <App /> }
  ]} privadas={[
    { path: '/api/materials?page=1&size=5', element: <Listado /> },
    { path: '/api/materials/:id', element: <Detalle /> }
  ]} />
}
