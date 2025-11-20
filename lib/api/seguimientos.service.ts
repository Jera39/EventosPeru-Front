import apiClient from "./axios.config"
import type { ApiResponse, Seguimiento } from "../types/api.types"

const SEGUIMIENTOS_ENDPOINTS = {
  BASE: "/api/seguimientos",
  BY_ID: (id: number) => `/api/seguimientos/${id}`,
  BY_EVENTO: (eventoId: number) => `/api/seguimientos/evento/${eventoId}`,
  ULTIMO: (eventoId: number) => `/api/seguimientos/evento/${eventoId}/ultimo`,
  EVIDENCIA: (id: number) => `/api/seguimientos/${id}/evidencia`,
}

class SeguimientosService {
  // Crear seguimiento (solo admin/encargado)
  async crear(data: {
    eventoId: number
    estadoActual: string
    observaciones: string
  }): Promise<ApiResponse<Seguimiento>> {
    const response = await apiClient.post<ApiResponse<Seguimiento>>(SEGUIMIENTOS_ENDPOINTS.BASE, data)
    return response.data
  }

  // Agregar evidencia (solo admin/encargado)
  async agregarEvidencia(
    seguimientoId: number,
    data: {
      evidenciaUrl: string
      evidenciaPath: string
    }
  ): Promise<ApiResponse<Seguimiento>> {
    const response = await apiClient.patch<ApiResponse<Seguimiento>>(
      SEGUIMIENTOS_ENDPOINTS.EVIDENCIA(seguimientoId),
      data
    )
    return response.data
  }

  // Obtener seguimientos de un evento
  async obtenerPorEvento(eventoId: number): Promise<ApiResponse<Seguimiento[]>> {
    const response = await apiClient.get<ApiResponse<Seguimiento[]>>(
      SEGUIMIENTOS_ENDPOINTS.BY_EVENTO(eventoId)
    )
    return response.data
  }

  // Obtener último seguimiento
  async obtenerUltimo(eventoId: number): Promise<ApiResponse<Seguimiento>> {
    const response = await apiClient.get<ApiResponse<Seguimiento>>(SEGUIMIENTOS_ENDPOINTS.ULTIMO(eventoId))
    return response.data
  }
}

export const seguimientosService = new SeguimientosService()
