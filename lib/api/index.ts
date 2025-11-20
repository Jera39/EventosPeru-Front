// Exportar todos los servicios desde un punto central
export { authService } from "./auth.service"
export { clientesService } from "./clientes.service"
export { encargadosService } from "./encargados.service"
export { eventosService } from "./eventos.service"
export { seguimientosService } from "./seguimientos.service"
export { comentariosService } from "./comentarios.service"

// También exportar tipos
export * from "../types/api.types"
