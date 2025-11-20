import apiClient from "./axios.config"
import type { ApiResponse, Comentario, CrearComentarioRequest, ReporteSatisfaccion } from "../types/api.types"

const COMENTARIOS_ENDPOINTS = {
  BASE: "/api/comentarios",
  BY_EVENTO: (eventoId: number) => `/api/comentarios/evento/${eventoId}`,
  BY_CLIENTE: (clienteId: number) => `/api/comentarios/cliente/${clienteId}`,
  BY_ENCARGADO: (encargadoId: number) => `/api/comentarios/encargado/${encargadoId}`,
  REPORTE: (encargadoId: number) => `/api/comentarios/encargado/${encargadoId}/reporte`,
}

class ComentariosService {
  // Crear comentario
  async crear(data: CrearComentarioRequest): Promise<ApiResponse<Comentario>> {
    const response = await apiClient.post<ApiResponse<Comentario>>(COMENTARIOS_ENDPOINTS.BASE, data)
    return response.data
  }

  // Obtener comentarios de un evento
  async obtenerPorEvento(eventoId: number): Promise<ApiResponse<Comentario[]>> {
    const response = await apiClient.get<ApiResponse<Comentario[]>>(COMENTARIOS_ENDPOINTS.BY_EVENTO(eventoId))
    return response.data
  }

  // Obtener comentarios de un cliente
  async obtenerPorCliente(clienteId: number): Promise<ApiResponse<Comentario[]>> {
    const response = await apiClient.get<ApiResponse<Comentario[]>>(
      COMENTARIOS_ENDPOINTS.BY_CLIENTE(clienteId)
    )
    return response.data
  }

  // Obtener feedback de un encargado
  async obtenerPorEncargado(encargadoId: number): Promise<ApiResponse<Comentario[]>> {
    const response = await apiClient.get<ApiResponse<Comentario[]>>(
      COMENTARIOS_ENDPOINTS.BY_ENCARGADO(encargadoId)
    )
    return response.data
  }

  // Obtener reporte de satisfacción de un encargado
  async obtenerReporte(encargadoId: number): Promise<ApiResponse<ReporteSatisfaccion>> {
    const response = await apiClient.get<ApiResponse<ReporteSatisfaccion>>(
      COMENTARIOS_ENDPOINTS.REPORTE(encargadoId)
    )
    return response.data
  }
}

export const comentariosService = new ComentariosService()
