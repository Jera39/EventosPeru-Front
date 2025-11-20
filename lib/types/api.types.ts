// Tipos para las respuestas de la API

export interface ApiResponse<T = any> {
  success: boolean
  message: string
  data?: T
}

// Usuario y Autenticación
export interface Usuario {
  id: number  // ID del usuario (viene del backend)
  usuarioId?: number  // Alias para id (guardado en localStorage)
  email: string
  nombre: string
  telefono: string
  roles: string[]
  mensaje?: string
  clienteId?: number  // ID del perfil de cliente asociado (si existe)
  encargadoId?: number | null  // ID del perfil de encargado asociado (si existe)
}

export interface LoginRequest {
  email: string
  password: string
}

export interface RegistroRequest {
  nombre: string
  email: string
  password: string
  telefono: string
  rol: "CLIENTE" | "PROVEEDOR" | "ADMIN"
}

// Cliente
export interface Cliente {
  id: number
  clienteId?: number  // Algunos endpoints del backend devuelven clienteId en lugar de id
  nombre: string
  email: string
  telefono: string
  direccion?: string
  roles?: string[]  // Roles del usuario asociado
  usuarioId?: number
  fechaRegistro?: string
}

// Encargado/Proveedor
export interface Encargado {
  id: number
  nombre: string
  email: string
  telefono: string
  especialidad: string
  experiencia: number
  disponible: boolean
  calificacionPromedio?: number
  totalCalificaciones?: number
}

export interface CalificacionEncargado {
  encargadoId: number
  encargadoNombre: string
  calificacionPromedio: number
  totalCalificaciones: number
}

// Evento
export interface Planificacion {
  planificacionId?: number
  tareasPlanificadas: string
  fechaPlanificacion: string
  recursos: string
  cronograma: string
}

export interface Evento {
  eventoId?: number
  id?: number          // Para compatibilidad con diferentes endpoints
  nombre?: string      // Para compatibilidad con requests
  titulo?: string      // Campo que devuelve el backend
  descripcion: string
  fechaInicio: string
  fechaFin: string
  ubicacion: string
  presupuesto: number
  estado?: "PENDIENTE" | "EN_EJECUCION" | "FINALIZADO" | "CANCELADO"
  clienteId: number
  clienteNombre?: string
  encargadoId?: number | null
  encargadoNombre?: string | null
  fechaCreacion?: string  // Campo adicional del backend
  planificacion?: Planificacion
}

export interface CrearEventoRequest {
  nombre: string
  descripcion: string
  fechaInicio: string
  fechaFin: string
  ubicacion: string
  presupuesto: number
  clienteId: number
  planificacion: {
    tareasPlanificadas: string
    fechaPlanificacion: string
    recursos: string
    cronograma: string
  }
}

// Seguimiento
export interface Seguimiento {
  seguimientoId: number
  eventoId: number
  fechaRegistro: string
  estadoActual: string
  observaciones: string
  evidenciaUrl?: string
  evidenciaPath?: string
}

// Comentario/Feedback
export interface Comentario {
  comentarioId: number
  eventoId: number
  clienteId: number
  clienteNombre?: string
  calificacion: number
  opinion: string
  fechaComentario: string
}

export interface CrearComentarioRequest {
  eventoId: number
  clienteId: number
  calificacion: number
  opinion: string
}

// Reporte de satisfacción
export interface ReporteSatisfaccion {
  encargadoId: number
  encargadoNombre: string
  especialidad: string
  calificacionPromedio: number
  totalComentarios: number
  comentarios: Comentario[]
}
