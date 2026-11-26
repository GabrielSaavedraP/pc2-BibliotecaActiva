import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import Examen from './ConexionExamen'
import './index.css'
createRoot(document.getElementById('root')!).render(<BrowserRouter><Examen /></BrowserRouter>)
