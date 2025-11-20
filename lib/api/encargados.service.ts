import apiClient from "./axios.config"
import type { ApiResponse, Encargado, CalificacionEncargado } from "../types/api.types"

const ENCARGADOS_ENDPOINTS = {
  BASE: "/api/encargados",
  BY_ID: (id: number) => `/api/encargados/${id}`,
  CALIFICACION: (id: number) => `/api/encargados/${id}/calificacion`,
  DISPONIBLES: "/api/encargados/disponibles",
  POR_ESPECIALIDAD: (especialidad: string) => `/api/encargados/especialidad/${especialidad}`,
  DISPONIBLES_ESPECIALIDAD: (especialidad: string) => `/api/encargados/disponibles/${especialidad}`,
}

class EncargadosService {
  // Obtener encargado por ID
  async obtenerPorId(id: number): Promise<ApiResponse<Encargado>> {
    const response = await apiClient.get<ApiResponse<Encargado>>(ENCARGADOS_ENDPOINTS.BY_ID(id))
    return response.data
  }

  // Obtener todos los encargados
  async obtenerTodos(): Promise<ApiResponse<Encargado[]>> {
    const response = await apiClient.get<ApiResponse<Encargado[]>>(ENCARGADOS_ENDPOINTS.BASE)
    return response.data
  }

  // Obtener calificación de un encargado
  async obtenerCalificacion(id: number): Promise<ApiResponse<CalificacionEncargado>> {
    const response = await apiClient.get<ApiResponse<CalificacionEncargado>>(
      ENCARGADOS_ENDPOINTS.CALIFICACION(id)
    )
    return response.data
  }

  // Consultar encargados disponibles
  async obtenerDisponibles(): Promise<ApiResponse<Encargado[]>> {
    const response = await apiClient.get<ApiResponse<Encargado[]>>(ENCARGADOS_ENDPOINTS.DISPONIBLES)
    return response.data
  }

  // Consultar por especialidad
  async obtenerPorEspecialidad(especialidad: string): Promise<ApiResponse<Encargado[]>> {
    const response = await apiClient.get<ApiResponse<Encargado[]>>(
      ENCARGADOS_ENDPOINTS.POR_ESPECIALIDAD(especialidad)
    )
    return response.data
  }

  // Consultar disponibles por especialidad
  async obtenerDisponiblesPorEspecialidad(especialidad: string): Promise<ApiResponse<Encargado[]>> {
    const response = await apiClient.get<ApiResponse<Encargado[]>>(
      ENCARGADOS_ENDPOINTS.DISPONIBLES_ESPECIALIDAD(especialidad)
    )
    return response.data
  }
}

export const encargadosService = new EncargadosService()
