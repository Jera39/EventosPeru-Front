import apiClient from "./axios.config"
import type { ApiResponse, Evento, CrearEventoRequest } from "../types/api.types"

const EVENTOS_ENDPOINTS = {
  BASE: "/api/eventos",
  BY_ID: (id: number) => `/api/eventos/${id}`,
  BY_CLIENTE: (clienteId: number) => `/api/eventos/cliente/${clienteId}`,
  BY_ENCARGADO: (encargadoId: number) => `/api/eventos/encargado/${encargadoId}`,
  BY_ESTADO: (estado: string) => `/api/eventos/estado/${estado}`,
  ASIGNAR: (id: number) => `/api/eventos/${id}/asignar`,
  CAMBIAR_ESTADO: (id: number) => `/api/eventos/${id}/estado`,
  CERRAR: (id: number) => `/api/eventos/${id}/cerrar`,
}

class EventosService {
  // Crear evento
  async crear(data: CrearEventoRequest): Promise<ApiResponse<Evento>> {
    const response = await apiClient.post<ApiResponse<Evento>>(EVENTOS_ENDPOINTS.BASE, data)
    return response.data
  }

  // Obtener evento por ID
  async obtenerPorId(id: number): Promise<ApiResponse<Evento>> {
    const response = await apiClient.get<ApiResponse<Evento>>(EVENTOS_ENDPOINTS.BY_ID(id))
    return response.data
  }

  // Obtener todos los eventos
  async obtenerTodos(): Promise<ApiResponse<Evento[]>> {
    const response = await apiClient.get<ApiResponse<Evento[]>>(EVENTOS_ENDPOINTS.BASE)
    return response.data
  }

  // Obtener eventos de un cliente
  async obtenerPorCliente(clienteId: number): Promise<ApiResponse<Evento[]>> {
    const response = await apiClient.get<ApiResponse<Evento[]>>(EVENTOS_ENDPOINTS.BY_CLIENTE(clienteId))
    return response.data
  }

  // Obtener eventos de un encargado
  async obtenerPorEncargado(encargadoId: number): Promise<ApiResponse<Evento[]>> {
    const response = await apiClient.get<ApiResponse<Evento[]>>(EVENTOS_ENDPOINTS.BY_ENCARGADO(encargadoId))
    return response.data
  }

  // Obtener eventos por estado
  async obtenerPorEstado(estado: string): Promise<ApiResponse<Evento[]>> {
    const response = await apiClient.get<ApiResponse<Evento[]>>(EVENTOS_ENDPOINTS.BY_ESTADO(estado))
    return response.data
  }

  // Asignar encargado a evento (solo admin)
  async asignarEncargado(eventoId: number, encargadoId: number): Promise<ApiResponse<Evento>> {
    const response = await apiClient.patch<ApiResponse<Evento>>(EVENTOS_ENDPOINTS.ASIGNAR(eventoId), {
      encargadoId,
    })
    return response.data
  }

  // Actualizar estado del evento (solo admin)
  async actualizarEstado(
    eventoId: number,
    nuevoEstado: "PENDIENTE" | "EN_EJECUCION" | "FINALIZADO" | "CANCELADO"
  ): Promise<ApiResponse<Evento>> {
    const response = await apiClient.patch<ApiResponse<Evento>>(EVENTOS_ENDPOINTS.CAMBIAR_ESTADO(eventoId), {
      nuevoEstado,
    })
    return response.data
  }

  // Cerrar evento (solo admin)
  async cerrar(
    eventoId: number,
    data: {
      resumen: string
      costoFinal: number
      fechaCierre: string
      observaciones?: string
    }
  ): Promise<ApiResponse<any>> {
    const response = await apiClient.post<ApiResponse<any>>(EVENTOS_ENDPOINTS.CERRAR(eventoId), data)
    return response.data
  }
}

export const eventosService = new EventosService()
