import apiClient from "./axios.config"
import type { ApiResponse, Cliente } from "../types/api.types"

const CLIENTES_ENDPOINTS = {
  BASE: "/api/clientes",
  BY_ID: (id: number) => `/api/clientes/${id}`,
  BY_USUARIO: (usuarioId: number) => `/api/clientes/usuario/${usuarioId}`,
  HISTORIAL: (id: number) => `/api/clientes/${id}/historial`,
}

class ClientesService {
  // Crear cliente
  async crear(data: Omit<Cliente, "id">): Promise<ApiResponse<Cliente>> {
    const response = await apiClient.post<ApiResponse<Cliente>>(CLIENTES_ENDPOINTS.BASE, data)
    return response.data
  }

  // Obtener cliente por ID
  async obtenerPorId(id: number): Promise<ApiResponse<Cliente>> {
    const response = await apiClient.get<ApiResponse<Cliente>>(CLIENTES_ENDPOINTS.BY_ID(id))
    return response.data
  }

  // Obtener todos los clientes
  async obtenerTodos(): Promise<ApiResponse<Cliente[]>> {
    const response = await apiClient.get<ApiResponse<Cliente[]>>(CLIENTES_ENDPOINTS.BASE)
    return response.data
  }

  // Obtener perfil de cliente por usuario ID
  async obtenerPorUsuarioId(usuarioId: number): Promise<ApiResponse<Cliente>> {
    const response = await apiClient.get<ApiResponse<Cliente>>(CLIENTES_ENDPOINTS.BY_USUARIO(usuarioId))
    return response.data
  }

  // Obtener historial de eventos
  async obtenerHistorial(id: number): Promise<ApiResponse<any[]>> {
    const response = await apiClient.get<ApiResponse<any[]>>(CLIENTES_ENDPOINTS.HISTORIAL(id))
    return response.data
  }

  // Actualizar cliente
  async actualizar(id: number, data: Partial<Cliente>): Promise<ApiResponse<Cliente>> {
    const response = await apiClient.put<ApiResponse<Cliente>>(CLIENTES_ENDPOINTS.BY_ID(id), data)
    return response.data
  }
}

export const clientesService = new ClientesService()
