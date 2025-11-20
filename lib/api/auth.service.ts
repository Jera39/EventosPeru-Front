import apiClient from "./axios.config"
import type { ApiResponse, LoginRequest, RegistroRequest, Usuario } from "../types/api.types"

const AUTH_ENDPOINTS = {
  LOGIN: "/api/auth/login",
  REGISTRO: "/api/auth/registro",
  RECUPERAR_PASSWORD: "/api/auth/recuperar-password",
  RESET_PASSWORD: "/api/auth/reset-password",
}

// Clave para localStorage
const STORAGE_KEY = "eventos_peru_user"

class AuthService {
  // Login
  async login(credentials: LoginRequest): Promise<ApiResponse<Usuario>> {
    console.log("🔐 Iniciando login...")
    const response = await apiClient.post<ApiResponse<Usuario>>(AUTH_ENDPOINTS.LOGIN, credentials)
    console.log("📦 Respuesta del login:", response.data)
    
    // Guardar usuario en localStorage si el login fue exitoso
    if (response.data.success && response.data.data) {
      const usuario = response.data.data
      console.log("✅ Login exitoso - Usuario ID:", usuario.id)
      console.log("🔍 Cliente ID del backend:", usuario.clienteId)
      console.log("🔍 Roles:", usuario.roles)
      
      // Convertir id a usuarioId para el localStorage
      const usuarioParaGuardar = {
        ...usuario,
        usuarioId: usuario.id  // Agregar usuarioId como alias de id
      }
      
      // El backend ya incluye clienteId en la respuesta, simplemente guardamos
      console.log("💾 Guardando usuario en localStorage con usuarioId:", usuarioParaGuardar.usuarioId, "y clienteId:", usuarioParaGuardar.clienteId)
      this.saveUser(usuarioParaGuardar)
      
      const savedUser = this.getCurrentUser()
      console.log("🔍 Usuario guardado verificado:", savedUser)
    }
    
    return response.data
  }

  // Registro
  async registro(data: RegistroRequest): Promise<ApiResponse<Usuario>> {
    console.log("📝 Iniciando registro con:", { nombre: data.nombre, email: data.email, rol: data.rol })
    const response = await apiClient.post<ApiResponse<Usuario>>(AUTH_ENDPOINTS.REGISTRO, data)
    console.log("📦 Respuesta del registro:", response.data)
    
    // Guardar usuario automáticamente después del registro
    if (response.data.success && response.data.data) {
      const usuario = response.data.data
      console.log("✅ Usuario registrado con ID:", usuario.id)
      console.log("🔍 Cliente ID del backend:", usuario.clienteId)
      console.log("🔍 Roles del usuario:", usuario.roles)
      
      // Convertir id a usuarioId para el localStorage
      const usuarioParaGuardar = {
        ...usuario,
        usuarioId: usuario.id  // Agregar usuarioId como alias de id
      }
      
      // El backend ya incluye clienteId en la respuesta, simplemente guardamos
      console.log("💾 Guardando usuario en localStorage con usuarioId:", usuarioParaGuardar.usuarioId, "y clienteId:", usuarioParaGuardar.clienteId)
      this.saveUser(usuarioParaGuardar)
      
      const savedUser = this.getCurrentUser()
      console.log("🔍 Usuario guardado verificado:", savedUser)
    }
    
    return response.data
  }

  // Recuperar contraseña
  async recuperarPassword(email: string): Promise<ApiResponse> {
    const response = await apiClient.post<ApiResponse>(AUTH_ENDPOINTS.RECUPERAR_PASSWORD, { email })
    return response.data
  }

  // Resetear contraseña
  async resetPassword(email: string, nuevaPassword: string): Promise<ApiResponse> {
    const response = await apiClient.post<ApiResponse>(AUTH_ENDPOINTS.RESET_PASSWORD, {
      email,
      nuevaPassword,
    })
    return response.data
  }

  // Guardar usuario en localStorage
  saveUser(user: Usuario): void {
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
    }
  }

  // Obtener usuario actual del localStorage
  getCurrentUser(): Usuario | null {
    if (typeof window !== "undefined") {
      const userStr = localStorage.getItem(STORAGE_KEY)
      if (userStr) {
        try {
          const user = JSON.parse(userStr)
          // Asegurar compatibilidad: si no tiene usuarioId pero sí id, convertirlo
          if (user.id && !user.usuarioId) {
            user.usuarioId = user.id
          }
          return user
        } catch (error) {
          console.error("Error al parsear usuario:", error)
          return null
        }
      }
    }
    return null
  }

  // Verificar si hay sesión activa
  isAuthenticated(): boolean {
    return this.getCurrentUser() !== null
  }

  // Cerrar sesión
  logout(): void {
    if (typeof window !== "undefined") {
      localStorage.removeItem(STORAGE_KEY)
    }
  }

  // Obtener ID del usuario actual (mantener para compatibilidad)
  getCurrentUserId(): number | null {
    const user = this.getCurrentUser()
    return user?.usuarioId || user?.id || null
  }

  // Verificar si el usuario tiene un rol específico
  hasRole(role: string): boolean {
    const user = this.getCurrentUser()
    return user?.roles?.includes(role) || false
  }
}

export const authService = new AuthService()
