export type Valores = Record<string, string>
export type Errores = Record<string, string>
export type Columna<T> = { titulo: string; valor: (item: T) => string | number }
export type Pagina<T> = { items: T[]; page: number; size: number; totalItems: number; totalPages: number }
export type Campo = {
  nombre: string; etiqueta: string; paso?: string
  tipo?: 'text' | 'email' | 'password' | 'number' | 'datetime-local' | 'textarea' | 'select'
  opciones?: { valor: string; texto: string; disabled?: boolean }[]
}
