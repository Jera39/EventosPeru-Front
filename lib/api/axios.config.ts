import axios from "axios"

// Configuración base de axios
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080"

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000, // 10 segundos
})

// Interceptor para manejar errores globalmente
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      // El servidor respondió con un código de error
      console.error("Error de respuesta:", error.response.data)
    } else if (error.request) {
      // La petición fue hecha pero no hubo respuesta
      console.error("Error de red:", error.request)
    } else {
      // Algo pasó al configurar la petición
      console.error("Error:", error.message)
    }
    return Promise.reject(error)
  }
)

export default apiClient
