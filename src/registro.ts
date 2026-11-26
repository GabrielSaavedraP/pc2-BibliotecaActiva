import { api } from './api'
import type { Campo, Errores, Valores } from './modelo'

export const registroInicial: Valores = { name: '' }
export const registroCampos: Campo[] = [{ nombre: 'name', etiqueta: 'Nombre' }]
export function validarRegistro(valores: Valores): Errores {
  const errores: Errores = {}
  const name = valores.name?.trim() ?? ''
  if (!name || name.length > 100) errores.name = 'Nombre de 1 a 100 caracteres'
  const password = valores.password ?? ''
  if (!/^[ -~]{8,72}$/.test(password)) {
    errores.password = 'Contraseña de 8 a 72 caracteres ASCII'
  }
  if (!/^[ -~]{1,100}$/.test(valores.name)) {
    errores.name = 'Nombre de 1 a 100 caracteres'
  }
  return errores
}
export async function registrar(valores: Valores) {
  await api.post('/api/auth/register', {
    name: valores.name.trim(), email: valores.email.trim(), password: valores.password
  })
}
