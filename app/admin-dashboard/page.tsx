"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { toast } from "sonner"
import { authService } from "@/lib/api/auth.service"
import { eventosService } from "@/lib/api/eventos.service"
import { clientesService } from "@/lib/api/clientes.service"
import { encargadosService } from "@/lib/api/encargados.service"
import { Evento, Cliente, Encargado, Usuario } from "@/lib/types/api.types"
import { useRouter } from "next/navigation"
import { 
  CalendarDays, 
  Users, 
  UserCheck, 
  Bell, 
  MessageSquare, 
  Settings, 
  Home,
  BarChart3,
  FileText,
  LogOut,
  Menu,
  X,
  Search,
  Plus,
  Filter,
  Download,
  RefreshCw
} from "lucide-react"
import { cn } from "@/lib/utils"

export default function AdminDashboard() {
  const [currentUser, setCurrentUser] = useState<Usuario | null>(null)
  const [userRoles, setUserRoles] = useState<string[]>([])
  const [eventos, setEventos] = useState<Evento[]>([])
  const [clientes, setClientes] = useState<Cliente[]>([])
  const [encargados, setEncargados] = useState<Encargado[]>([
    {
      id: 1,
      nombre: "Pedro Martínez",
      email: "pedro.martinez@email.com",
      telefono: "965432187",
      especialidad: "Organizador de bodas",
      experiencia: 5,
      disponible: true,
      calificacionPromedio: 4.8,
      totalCalificaciones: 24
    },
    {
      id: 2,
      nombre: "Lucía Fernández",
      email: "lucia.fernandez@email.com",
      telefono: "987123456",
      especialidad: "Catering",
      experiencia: 8,
      disponible: true,
      calificacionPromedio: 4.6,
      totalCalificaciones: 18
    },
    {
      id: 3,
      nombre: "Roberto Silva",
      email: "roberto.silva@email.com",
      telefono: "945678123",
      especialidad: "DJ y sonido",
      experiencia: 3,
      disponible: false,
      calificacionPromedio: 4.2,
      totalCalificaciones: 12
    },
    {
      id: 4,
      nombre: "Carmen López",
      email: "carmen.lopez@email.com",
      telefono: "912345678",
      especialidad: "Decorador de eventos",
      experiencia: 7,
      disponible: true,
      calificacionPromedio: 4.9,
      totalCalificaciones: 31
    },
    {
      id: 5,
      nombre: "Miguel Torres",
      email: "miguel.torres@email.com",
      telefono: "934567890",
      especialidad: "Organizador de eventos corporativos",
      experiencia: 10,
      disponible: true,
      calificacionPromedio: 4.7,
      totalCalificaciones: 22
    }
  ])
  const [loading, setLoading] = useState(true)
  const [checking, setChecking] = useState(true)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("dashboard")
  const [searchTerm, setSearchTerm] = useState("")
  const router = useRouter()

  useEffect(() => {
    const checkAuthAndLoadData = async () => {
      console.log("🔄 Admin-dashboard iniciando verificación de autenticación...")
      
      // Pequeña pausa para asegurar que el localStorage esté sincronizado
      await new Promise(resolve => setTimeout(resolve, 100))
      
      const user = authService.getCurrentUser()
      console.log("🔍 Usuario obtenido en admin-dashboard:", user)
      
      if (!user) {
        console.log("❌ No hay usuario logueado, redirigiendo a login")
        router.replace("/login")
        return
      }

      const roles = user.roles || []
      console.log("🔍 Usuario encontrado:", user.nombre, "con roles:", roles)
      
      // Verificar que tenga rol de admin o proveedor
      if (!roles.includes("ROLE_ADMIN") && !roles.includes("ROLE_PROVEEDOR")) {
        console.log("❌ Usuario no tiene permisos de admin/proveedor, redirigiendo a dashboard")
        router.replace("/dashboard")
        return
      }

      console.log("✅ Usuario autorizado para admin-dashboard")
      setCurrentUser(user)
      setUserRoles(roles)
      setChecking(false)
      await loadDashboardData(roles)
    }

    checkAuthAndLoadData()
  }, [router])

  const loadDashboardData = async (roles: string[]) => {
    try {
      setLoading(true)
      
      // Cargar eventos
      const eventosResponse = await eventosService.obtenerTodos()
      if (eventosResponse.success && eventosResponse.data) {
        setEventos(eventosResponse.data)
      }

      // Solo los administradores pueden ver todos los clientes y encargados
      if (roles.includes("ROLE_ADMIN")) {
        const clientesResponse = await clientesService.obtenerTodos()
        if (clientesResponse.success && clientesResponse.data) {
          setClientes(clientesResponse.data)
        }

        const encargadosResponse = await encargadosService.obtenerTodos()
        if (encargadosResponse.success && encargadosResponse.data) {
          setEncargados(encargadosResponse.data)
        }
      } else if (roles.includes("ROLE_PROVEEDOR")) {
        // Los proveedores solo ven sus eventos asignados
        const user = authService.getCurrentUser()
        if (user?.encargadoId && eventosResponse.success && eventosResponse.data) {
          const eventosAsignados = eventosResponse.data.filter(
            evento => evento.encargadoId === user.encargadoId
          )
          setEventos(eventosAsignados)
        }
      }
    } catch (error) {
      console.error("Error cargando datos del dashboard:", error)
    } finally {
      setLoading(false)
    }
  }

  const isAdmin = userRoles.includes("ROLE_ADMIN")
  const isProveedor = userRoles.includes("ROLE_PROVEEDOR")

  // Configuración del menú lateral
  const menuItems = [
    { 
      id: "dashboard", 
      label: "Dashboard", 
      icon: Home, 
      available: true 
    },
    { 
      id: "eventos", 
      label: "Eventos", 
      icon: CalendarDays, 
      available: true 
    },
    { 
      id: "clientes", 
      label: "Clientes", 
      icon: Users, 
      available: isAdmin 
    },
    { 
      id: "proveedores", 
      label: "Proveedores", 
      icon: UserCheck, 
      available: isAdmin 
    },
    { 
      id: "reportes", 
      label: "Reportes", 
      icon: BarChart3, 
      available: isAdmin 
    },
    { 
      id: "notificaciones", 
      label: "Notificaciones", 
      icon: Bell, 
      available: true 
    },
    { 
      id: "comentarios", 
      label: "Comentarios", 
      icon: MessageSquare, 
      available: true 
    },
    { 
      id: "configuracion", 
      label: "Configuración", 
      icon: Settings, 
      available: true 
    },
  ].filter(item => item.available)

  const handleLogout = () => {
    authService.logout()
    router.push("/login")
  }

  const refreshData = () => {
    loadDashboardData(userRoles)
  }

  if (checking) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
          <p className="mt-4 text-lg text-gray-600">Verificando permisos...</p>
        </div>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
          <p className="mt-4 text-lg text-gray-600">Cargando dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className={cn(
        "fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0",
        sidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="flex items-center justify-between h-16 px-6 border-b">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">EP</span>
            </div>
            <span className="font-bold text-gray-900">Eventos Perú</span>
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="lg:hidden"
            onClick={() => setSidebarOpen(false)}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>

        {/* Usuario */}
        <div className="p-6 border-b">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
              <span className="text-blue-600 font-semibold">
                {currentUser?.nombre?.charAt(0) || "U"}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">
                {currentUser?.nombre}
              </p>
              <div className="flex gap-1 mt-1">
                {userRoles.map(role => (
                  <Badge key={role} variant="secondary" className="text-xs">
                    {role.replace("ROLE_", "")}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Navegación */}
        <nav className="flex-1 p-4 space-y-1">
          {menuItems.map((item) => {
            const IconComponent = item.icon
            return (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={cn(
                  "w-full flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors",
                  activeSection === item.id
                    ? "bg-blue-100 text-blue-700"
                    : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                )}
              >
                <IconComponent className="mr-3 h-5 w-5" />
                {item.label}
              </button>
            )
          })}
        </nav>

        {/* Logout */}
        <div className="p-4 border-t">
          <Button
            variant="ghost"
            className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50"
            onClick={handleLogout}
          >
            <LogOut className="mr-3 h-5 w-5" />
            Cerrar Sesión
          </Button>
        </div>
      </aside>

      {/* Overlay para móviles */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Contenido Principal */}
      <main className="flex-1 lg:ml-0">
        {/* Header */}
        <header className="bg-white shadow-sm border-b">
          <div className="flex items-center justify-between h-16 px-6">
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="sm"
                className="lg:hidden"
                onClick={() => setSidebarOpen(true)}
              >
                <Menu className="h-5 w-5" />
              </Button>
              <h1 className="text-xl font-semibold text-gray-900">
                {menuItems.find(item => item.id === activeSection)?.label || "Dashboard"}
              </h1>
            </div>
            
            <div className="flex items-center space-x-3">
              <Button
                variant="outline"
                size="sm"
                onClick={refreshData}
                disabled={loading}
              >
                <RefreshCw className={cn("h-4 w-4", loading && "animate-spin")} />
              </Button>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Buscar..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 w-64"
                />
              </div>
            </div>
          </div>
        </header>

        {/* Contenido */}
        <div className="p-6">
          {activeSection === "dashboard" && (
            <DashboardOverview 
              eventos={eventos}
              clientes={clientes}
              encargados={encargados}
              isAdmin={isAdmin}
              isProveedor={isProveedor}
            />
          )}
          
          {activeSection === "eventos" && (
            <EventosSection 
              eventos={eventos}
              isAdmin={isAdmin}
              searchTerm={searchTerm}
              router={router}
            />
          )}
          
          {activeSection === "clientes" && isAdmin && (
            <ClientesSection 
              clientes={clientes}
              searchTerm={searchTerm}
            />
          )}
          
          {activeSection === "proveedores" && isAdmin && (
            <ProveedoresSection 
              encargados={encargados}
              searchTerm={searchTerm}
            />
          )}
          
          {activeSection === "reportes" && isAdmin && (
            <ReportesSection 
              eventos={eventos}
              clientes={clientes}
              encargados={encargados}
            />
          )}
          
          {activeSection === "notificaciones" && (
            <NotificacionesSection isAdmin={isAdmin} />
          )}
          
          {activeSection === "comentarios" && (
            <ComentariosSection isAdmin={isAdmin} />
          )}
          
          {activeSection === "configuracion" && (
            <ConfiguracionSection 
              currentUser={currentUser}
              isAdmin={isAdmin}
            />
          )}
        </div>
      </main>
    </div>
  )
}

// Componentes de las diferentes secciones
function DashboardOverview({ eventos, clientes, encargados, isAdmin, isProveedor }: {
  eventos: Evento[]
  clientes: Cliente[]
  encargados: Encargado[]
  isAdmin: boolean
  isProveedor: boolean
}) {
  return (
    <div className="space-y-6">
      {/* Estadísticas Principales */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Eventos</CardTitle>
            <CalendarDays className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{eventos.length}</div>
            <p className="text-xs text-muted-foreground">
              {eventos.filter(e => e.estado === "PENDIENTE").length} pendientes
            </p>
          </CardContent>
        </Card>

        {isAdmin && (
          <>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Clientes</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{clientes.length}</div>
                <p className="text-xs text-muted-foreground">
                  Clientes registrados
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Proveedores</CardTitle>
                <UserCheck className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{encargados.length}</div>
                <p className="text-xs text-muted-foreground">
                  {encargados.filter(e => e.disponible).length} disponibles
                </p>
              </CardContent>
            </Card>
          </>
        )}

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              {isProveedor ? "Mis Eventos" : "Eventos Activos"}
            </CardTitle>
            <Bell className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {eventos.filter(e => e.estado !== "FINALIZADO").length}
            </div>
            <p className="text-xs text-muted-foreground">
              En progreso o pendientes
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Gráficos y resumen rápido */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Eventos Recientes</CardTitle>
            <CardDescription>Últimos eventos creados</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {eventos.slice(0, 5).map((evento) => (
                <div key={evento.eventoId} className="flex justify-between items-center">
                  <div>
                    <p className="font-medium">{evento.titulo || evento.nombre}</p>
                    <p className="text-sm text-muted-foreground">{evento.ubicacion}</p>
                  </div>
                  <Badge variant={
                    evento.estado === "PENDIENTE" ? "default" :
                    evento.estado === "EN_EJECUCION" ? "secondary" :
                    "outline"
                  }>
                    {evento.estado}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Estados de Eventos</CardTitle>
            <CardDescription>Distribución por estado</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {["PENDIENTE", "EN_EJECUCION", "FINALIZADO", "CANCELADO"].map((estado) => {
                const count = eventos.filter(e => e.estado === estado).length
                const percentage = eventos.length > 0 ? (count / eventos.length) * 100 : 0
                return (
                  <div key={estado} className="flex justify-between items-center">
                    <span className="text-sm">{estado}</span>
                    <div className="flex items-center gap-2">
                      <div className="w-20 bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full" 
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                      <span className="text-sm text-muted-foreground w-8">{count}</span>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function EventosSection({ eventos, isAdmin, searchTerm, router }: {
  eventos: Evento[]
  isAdmin: boolean
  searchTerm: string
  router: any
}) {
  const [eventosList, setEventosList] = useState<Evento[]>(eventos)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false)
  const [isAssignDialogOpen, setIsAssignDialogOpen] = useState(false)
  const [editingEvento, setEditingEvento] = useState<Evento | null>(null)
  const [viewingEvento, setViewingEvento] = useState<Evento | null>(null)
  const [assigningEvento, setAssigningEvento] = useState<Evento | null>(null)
  const [loading, setLoading] = useState(false)
  const [selectedEncargado, setSelectedEncargado] = useState<string>("")
  const [newEvento, setNewEvento] = useState({
    nombre: "",
    descripcion: "",
    fechaInicio: "",
    fechaFin: "",
    ubicacion: "",
    presupuesto: 0,
    clienteId: 0,
    encargadoId: null as number | null
  })

  // Lista simulada de clientes para el select
  const [clientes] = useState([
    { id: 1, nombre: "Juan Pérez" },
    { id: 2, nombre: "María García" },
    { id: 3, nombre: "Carlos López" }
  ])

  // Lista simulada de encargados para asignación
  const [encargados] = useState([
    { id: 1, nombre: "Ana Martín", especialidad: "Organizador de bodas", disponible: true },
    { id: 2, nombre: "Pedro Silva", especialidad: "Eventos corporativos", disponible: true },
    { id: 3, nombre: "Laura Torres", especialidad: "Fiestas infantiles", disponible: false }
  ])

  // Actualizar la lista cuando cambien los props
  useEffect(() => {
    setEventosList(eventos)
  }, [eventos])

  const filteredEventos = eventosList.filter(evento => 
    (evento.titulo || evento.nombre || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
    evento.descripcion.toLowerCase().includes(searchTerm.toLowerCase()) ||
    evento.ubicacion.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleAddEvento = async () => {
    if (!newEvento.nombre || !newEvento.descripcion || !newEvento.fechaInicio || 
        !newEvento.fechaFin || !newEvento.ubicacion || !newEvento.clienteId) {
      toast.error("Por favor completa todos los campos obligatorios")
      return
    }

    if (new Date(newEvento.fechaInicio) >= new Date(newEvento.fechaFin)) {
      toast.error("La fecha de fin debe ser posterior a la fecha de inicio")
      return
    }

    setLoading(true)
    try {
      // Aquí iría la llamada a la API para crear el evento
      // const response = await eventosService.crear(newEvento)
      
      // Simulación para demostrar funcionalidad
      const clienteSeleccionado = clientes.find(c => c.id === newEvento.clienteId)
      const encargadoSeleccionado = encargados.find(e => e.id === newEvento.encargadoId)
      
      const nuevoEvento: Evento = {
        eventoId: Date.now(), // ID temporal
        nombre: newEvento.nombre,
        titulo: newEvento.nombre,
        descripcion: newEvento.descripcion,
        fechaInicio: newEvento.fechaInicio,
        fechaFin: newEvento.fechaFin,
        ubicacion: newEvento.ubicacion,
        presupuesto: newEvento.presupuesto,
        estado: "PENDIENTE",
        clienteId: newEvento.clienteId,
        clienteNombre: clienteSeleccionado?.nombre,
        encargadoId: newEvento.encargadoId,
        encargadoNombre: encargadoSeleccionado?.nombre || null,
        fechaCreacion: new Date().toISOString()
      }

      setEventosList(prev => [...prev, nuevoEvento])
      setNewEvento({
        nombre: "",
        descripcion: "",
        fechaInicio: "",
        fechaFin: "",
        ubicacion: "",
        presupuesto: 0,
        clienteId: 0,
        encargadoId: null
      })
      setIsAddDialogOpen(false)
      toast.success("Evento creado exitosamente")
    } catch (error) {
      console.error("Error al crear evento:", error)
      toast.error("Error al crear el evento")
    } finally {
      setLoading(false)
    }
  }

  const handleEditEvento = async () => {
    if (!editingEvento?.nombre || !editingEvento?.descripcion || 
        !editingEvento?.fechaInicio || !editingEvento?.fechaFin || 
        !editingEvento?.ubicacion) {
      toast.error("Por favor completa todos los campos obligatorios")
      return
    }

    setLoading(true)
    try {
      // Aquí iría la llamada a la API para actualizar el evento
      // const response = await eventosService.actualizar(editingEvento.eventoId, editingEvento)
      
      // Simulación para demostrar funcionalidad
      setEventosList(prev => 
        prev.map(evento => 
          evento.eventoId === editingEvento.eventoId ? editingEvento : evento
        )
      )

      setEditingEvento(null)
      setIsEditDialogOpen(false)
      toast.success("Evento actualizado exitosamente")
    } catch (error) {
      console.error("Error al actualizar evento:", error)
      toast.error("Error al actualizar el evento")
    } finally {
      setLoading(false)
    }
  }

  const handleAssignEncargado = async () => {
    if (!selectedEncargado || !assigningEvento) {
      toast.error("Por favor selecciona un encargado")
      return
    }

    setLoading(true)
    try {
      // Aquí iría la llamada a la API para asignar encargado
      // await eventosService.asignarEncargado(assigningEvento.eventoId, parseInt(selectedEncargado))
      
      const encargadoSeleccionado = encargados.find(e => e.id === parseInt(selectedEncargado))
      
      setEventosList(prev => 
        prev.map(evento => 
          evento.eventoId === assigningEvento.eventoId 
            ? { 
                ...evento, 
                encargadoId: parseInt(selectedEncargado),
                encargadoNombre: encargadoSeleccionado?.nombre || null,
                estado: "EN_EJECUCION"
              }
            : evento
        )
      )

      setAssigningEvento(null)
      setSelectedEncargado("")
      setIsAssignDialogOpen(false)
      toast.success("Encargado asignado exitosamente")
    } catch (error) {
      console.error("Error al asignar encargado:", error)
      toast.error("Error al asignar encargado")
    } finally {
      setLoading(false)
    }
  }

  const handleChangeStatus = async (eventoId: number | undefined, newStatus: string) => {
    if (!eventoId) return

    setLoading(true)
    try {
      // Aquí iría la llamada a la API para cambiar estado
      // await eventosService.cambiarEstado(eventoId, newStatus)
      
      setEventosList(prev => 
        prev.map(evento => 
          evento.eventoId === eventoId 
            ? { ...evento, estado: newStatus as any }
            : evento
        )
      )

      toast.success(`Estado cambiado a ${newStatus}`)
    } catch (error) {
      console.error("Error al cambiar estado:", error)
      toast.error("Error al cambiar estado")
    } finally {
      setLoading(false)
    }
  }

  const openEditDialog = (evento: Evento) => {
    setEditingEvento({ ...evento })
    setIsEditDialogOpen(true)
  }

  const openViewDialog = (evento: Evento) => {
    setViewingEvento(evento)
    setIsViewDialogOpen(true)
  }

  const openAssignDialog = (evento: Evento) => {
    setAssigningEvento(evento)
    setSelectedEncargado("")
    setIsAssignDialogOpen(true)
  }

  const handleDeleteEvento = async (eventoId: number | undefined) => {
    if (!eventoId || !confirm("¿Estás seguro de que quieres eliminar este evento?")) {
      return
    }

    setLoading(true)
    try {
      // Aquí iría la llamada a la API para eliminar el evento
      // await eventosService.eliminar(eventoId)
      
      setEventosList(prev => prev.filter(evento => evento.eventoId !== eventoId))
      toast.success("Evento eliminado exitosamente")
    } catch (error) {
      console.error("Error al eliminar evento:", error)
      toast.error("Error al eliminar el evento")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Gestión de Eventos</h2>
        {isAdmin && (
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Crear Evento
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[600px]">
              <DialogHeader>
                <DialogTitle>Crear Nuevo Evento</DialogTitle>
                <DialogDescription>
                  Completa la información del nuevo evento
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4 max-h-[60vh] overflow-y-auto">
                <div className="grid gap-2">
                  <Label htmlFor="evento-nombre">Nombre del evento *</Label>
                  <Input
                    id="evento-nombre"
                    value={newEvento.nombre}
                    onChange={(e) => setNewEvento(prev => ({ ...prev, nombre: e.target.value }))}
                    placeholder="Ej: Boda de Juan y María"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="evento-descripcion">Descripción *</Label>
                  <Textarea
                    id="evento-descripcion"
                    value={newEvento.descripcion}
                    onChange={(e) => setNewEvento(prev => ({ ...prev, descripcion: e.target.value }))}
                    placeholder="Describe los detalles del evento..."
                    className="min-h-[100px]"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="evento-inicio">Fecha de inicio *</Label>
                    <Input
                      id="evento-inicio"
                      type="datetime-local"
                      value={newEvento.fechaInicio}
                      onChange={(e) => setNewEvento(prev => ({ ...prev, fechaInicio: e.target.value }))}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="evento-fin">Fecha de fin *</Label>
                    <Input
                      id="evento-fin"
                      type="datetime-local"
                      value={newEvento.fechaFin}
                      onChange={(e) => setNewEvento(prev => ({ ...prev, fechaFin: e.target.value }))}
                    />
                  </div>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="evento-ubicacion">Ubicación *</Label>
                  <Input
                    id="evento-ubicacion"
                    value={newEvento.ubicacion}
                    onChange={(e) => setNewEvento(prev => ({ ...prev, ubicacion: e.target.value }))}
                    placeholder="Ej: Salón Las Flores, Lima"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="evento-presupuesto">Presupuesto (S/.)</Label>
                    <Input
                      id="evento-presupuesto"
                      type="number"
                      min="0"
                      value={newEvento.presupuesto}
                      onChange={(e) => setNewEvento(prev => ({ ...prev, presupuesto: parseFloat(e.target.value) || 0 }))}
                      placeholder="Ej: 5000"
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="evento-cliente">Cliente *</Label>
                    <Select 
                      value={newEvento.clienteId.toString()} 
                      onValueChange={(value) => setNewEvento(prev => ({ ...prev, clienteId: parseInt(value) }))}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Selecciona un cliente" />
                      </SelectTrigger>
                      <SelectContent>
                        {clientes.map(cliente => (
                          <SelectItem key={cliente.id} value={cliente.id.toString()}>
                            {cliente.nombre}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="evento-encargado">Encargado (opcional)</Label>
                  <Select 
                    value={newEvento.encargadoId?.toString() || ""} 
                    onValueChange={(value) => setNewEvento(prev => ({ 
                      ...prev, 
                      encargadoId: value ? parseInt(value) : null 
                    }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Selecciona un encargado" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">Sin asignar</SelectItem>
                      {encargados.filter(e => e.disponible).map(encargado => (
                        <SelectItem key={encargado.id} value={encargado.id.toString()}>
                          {encargado.nombre} - {encargado.especialidad}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <DialogFooter>
                <Button 
                  variant="outline" 
                  onClick={() => setIsAddDialogOpen(false)}
                  disabled={loading}
                >
                  Cancelar
                </Button>
                <Button 
                  onClick={handleAddEvento}
                  disabled={loading}
                >
                  {loading ? "Creando..." : "Crear Evento"}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        )}
      </div>

      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle>Eventos</CardTitle>
              <CardDescription>
                {filteredEventos.length} de {eventosList.length} eventos
              </CardDescription>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                Filtros
              </Button>
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Exportar
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredEventos.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <CalendarDays className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>No se encontraron eventos</p>
                <p className="text-sm">
                  {searchTerm ? "Intenta con otros términos de búsqueda" : "Crea tu primer evento"}
                </p>
              </div>
            ) : (
              filteredEventos.map((evento) => (
                <div key={evento.eventoId} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg">
                        {evento.titulo || evento.nombre}
                      </h3>
                      <p className="text-gray-600 mt-1">{evento.descripcion}</p>
                      <div className="flex gap-2 mt-2 flex-wrap">
                        <Badge 
                          variant={
                            evento.estado === "PENDIENTE" ? "default" :
                            evento.estado === "EN_EJECUCION" ? "secondary" :
                            evento.estado === "FINALIZADO" ? "outline" : "destructive"
                          }
                          className="cursor-pointer"
                          onClick={() => isAdmin && handleChangeStatus(evento.eventoId, 
                            evento.estado === "PENDIENTE" ? "EN_EJECUCION" :
                            evento.estado === "EN_EJECUCION" ? "FINALIZADO" : "PENDIENTE"
                          )}
                        >
                          {evento.estado}
                        </Badge>
                        {evento.encargadoNombre ? (
                          <Badge variant="outline">
                            👤 {evento.encargadoNombre}
                          </Badge>
                        ) : (
                          <Badge variant="secondary" className="text-orange-600">
                            ⚠️ Sin asignar
                          </Badge>
                        )}
                        {evento.clienteNombre && (
                          <Badge variant="outline">
                            🏢 {evento.clienteNombre}
                          </Badge>
                        )}
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm text-gray-500 mt-2">
                        <p>📅 Inicio: {new Date(evento.fechaInicio).toLocaleDateString()}</p>
                        <p>🏁 Fin: {new Date(evento.fechaFin).toLocaleDateString()}</p>
                        <p>📍 {evento.ubicacion}</p>
                        <p>💰 S/. {evento.presupuesto}</p>
                      </div>
                    </div>
                    <div className="flex gap-2 ml-4 flex-wrap">
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => openViewDialog(evento)}
                      >
                        Ver
                      </Button>
                      {isAdmin && (
                        <>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => openEditDialog(evento)}
                          >
                            Editar
                          </Button>
                          {!evento.encargadoId && (
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => openAssignDialog(evento)}
                              className="text-blue-600 hover:text-blue-700"
                            >
                              Asignar
                            </Button>
                          )}
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleDeleteEvento(evento.eventoId)}
                            className="text-red-600 hover:text-red-700 hover:bg-red-50"
                          >
                            Eliminar
                          </Button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>

      {/* Modal de Edición de Evento */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Editar Evento</DialogTitle>
            <DialogDescription>
              Modifica la información del evento
            </DialogDescription>
          </DialogHeader>
          {editingEvento && (
            <div className="grid gap-4 py-4 max-h-[60vh] overflow-y-auto">
              <div className="grid gap-2">
                <Label htmlFor="edit-evento-nombre">Nombre del evento *</Label>
                <Input
                  id="edit-evento-nombre"
                  value={editingEvento.titulo || editingEvento.nombre || ""}
                  onChange={(e) => setEditingEvento(prev => 
                    prev ? { ...prev, titulo: e.target.value, nombre: e.target.value } : null
                  )}
                  placeholder="Ej: Boda de Juan y María"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="edit-evento-descripcion">Descripción *</Label>
                <Textarea
                  id="edit-evento-descripcion"
                  value={editingEvento.descripcion}
                  onChange={(e) => setEditingEvento(prev => 
                    prev ? { ...prev, descripcion: e.target.value } : null
                  )}
                  placeholder="Describe los detalles del evento..."
                  className="min-h-[100px]"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="edit-evento-inicio">Fecha de inicio *</Label>
                  <Input
                    id="edit-evento-inicio"
                    type="datetime-local"
                    value={editingEvento.fechaInicio ? editingEvento.fechaInicio.slice(0, 16) : ""}
                    onChange={(e) => setEditingEvento(prev => 
                      prev ? { ...prev, fechaInicio: e.target.value } : null
                    )}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="edit-evento-fin">Fecha de fin *</Label>
                  <Input
                    id="edit-evento-fin"
                    type="datetime-local"
                    value={editingEvento.fechaFin ? editingEvento.fechaFin.slice(0, 16) : ""}
                    onChange={(e) => setEditingEvento(prev => 
                      prev ? { ...prev, fechaFin: e.target.value } : null
                    )}
                  />
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="edit-evento-ubicacion">Ubicación *</Label>
                <Input
                  id="edit-evento-ubicacion"
                  value={editingEvento.ubicacion}
                  onChange={(e) => setEditingEvento(prev => 
                    prev ? { ...prev, ubicacion: e.target.value } : null
                  )}
                  placeholder="Ej: Salón Las Flores, Lima"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="edit-evento-presupuesto">Presupuesto (S/.)</Label>
                <Input
                  id="edit-evento-presupuesto"
                  type="number"
                  min="0"
                  value={editingEvento.presupuesto}
                  onChange={(e) => setEditingEvento(prev => 
                    prev ? { ...prev, presupuesto: parseFloat(e.target.value) || 0 } : null
                  )}
                  placeholder="Ej: 5000"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="edit-evento-estado">Estado</Label>
                <Select 
                  value={editingEvento.estado || ""} 
                  onValueChange={(value) => setEditingEvento(prev => 
                    prev ? { ...prev, estado: value as any } : null
                  )}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selecciona un estado" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="PENDIENTE">Pendiente</SelectItem>
                    <SelectItem value="EN_EJECUCION">En Ejecución</SelectItem>
                    <SelectItem value="FINALIZADO">Finalizado</SelectItem>
                    <SelectItem value="CANCELADO">Cancelado</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button 
              variant="outline" 
              onClick={() => {
                setIsEditDialogOpen(false)
                setEditingEvento(null)
              }}
              disabled={loading}
            >
              Cancelar
            </Button>
            <Button 
              onClick={handleEditEvento}
              disabled={loading}
            >
              {loading ? "Actualizando..." : "Actualizar Evento"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Modal de Asignación de Encargado */}
      <Dialog open={isAssignDialogOpen} onOpenChange={setIsAssignDialogOpen}>
        <DialogContent className="sm:max-w-[400px]">
          <DialogHeader>
            <DialogTitle>Asignar Encargado</DialogTitle>
            <DialogDescription>
              Selecciona un encargado para el evento: {assigningEvento?.titulo || assigningEvento?.nombre}
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="select-encargado">Encargado disponible</Label>
              <Select 
                value={selectedEncargado} 
                onValueChange={setSelectedEncargado}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Selecciona un encargado" />
                </SelectTrigger>
                <SelectContent>
                  {encargados.filter(e => e.disponible).map(encargado => (
                    <SelectItem key={encargado.id} value={encargado.id.toString()}>
                      <div className="flex flex-col">
                        <span>{encargado.nombre}</span>
                        <span className="text-xs text-gray-500">{encargado.especialidad}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button 
              variant="outline" 
              onClick={() => {
                setIsAssignDialogOpen(false)
                setAssigningEvento(null)
                setSelectedEncargado("")
              }}
              disabled={loading}
            >
              Cancelar
            </Button>
            <Button 
              onClick={handleAssignEncargado}
              disabled={loading || !selectedEncargado}
            >
              {loading ? "Asignando..." : "Asignar Encargado"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Modal de Detalles del Evento */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="sm:max-w-[700px]">
          <DialogHeader>
            <DialogTitle>Detalles del Evento</DialogTitle>
            <DialogDescription>
              Información completa del evento {viewingEvento?.titulo || viewingEvento?.nombre}
            </DialogDescription>
          </DialogHeader>
          {viewingEvento && (
            <div className="grid gap-6 py-4 max-h-[70vh] overflow-y-auto">
              {/* Información básica */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <div>
                    <label className="text-sm font-medium text-gray-600">Título del Evento</label>
                    <p className="text-gray-900 font-semibold">
                      {viewingEvento.titulo || viewingEvento.nombre}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-600">Ubicación</label>
                    <p className="text-gray-900">{viewingEvento.ubicacion}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-600">Estado</label>
                    <Badge 
                      variant={
                        viewingEvento.estado === "FINALIZADO" ? "default" :
                        viewingEvento.estado === "EN_EJECUCION" ? "secondary" :
                        viewingEvento.estado === "CANCELADO" ? "destructive" : "outline"
                      }
                      className="block w-fit"
                    >
                      {viewingEvento.estado || "PENDIENTE"}
                    </Badge>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div>
                    <label className="text-sm font-medium text-gray-600">Presupuesto</label>
                    <p className="text-gray-900 font-semibold">
                      S/ {viewingEvento.presupuesto?.toLocaleString() || "0"}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-600">Cliente</label>
                    <p className="text-gray-900">{viewingEvento.clienteNombre || `Cliente #${viewingEvento.clienteId}`}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-600">Encargado</label>
                    <p className="text-gray-900">
                      {viewingEvento.encargadoNombre || (viewingEvento.encargadoId ? `Encargado #${viewingEvento.encargadoId}` : "Sin asignar")}
                    </p>
                  </div>
                </div>
              </div>

              {/* Descripción */}
              <div>
                <label className="text-sm font-medium text-gray-600">Descripción</label>
                <div className="mt-1 p-3 bg-gray-50 rounded-md">
                  <p className="text-gray-900">{viewingEvento.descripcion}</p>
                </div>
              </div>

              {/* Fechas */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-600">Fecha de Inicio</label>
                  <div className="flex items-center gap-2 mt-1">
                    <CalendarDays className="h-4 w-4 text-gray-500" />
                    <p className="text-gray-900">
                      {new Date(viewingEvento.fechaInicio).toLocaleDateString('es-ES', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </p>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">Fecha de Fin</label>
                  <div className="flex items-center gap-2 mt-1">
                    <CalendarDays className="h-4 w-4 text-gray-500" />
                    <p className="text-gray-900">
                      {new Date(viewingEvento.fechaFin).toLocaleDateString('es-ES', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </p>
                  </div>
                </div>
              </div>

              {/* Información adicional */}
              {viewingEvento.fechaCreacion && (
                <div>
                  <label className="text-sm font-medium text-gray-600">Fecha de Creación</label>
                  <p className="text-gray-500 text-sm">
                    {new Date(viewingEvento.fechaCreacion).toLocaleDateString('es-ES')}
                  </p>
                </div>
              )}

              {/* Planificación (si existe) */}
              {viewingEvento.planificacion && (
                <div className="border-t pt-4">
                  <h4 className="font-medium text-gray-900 mb-3">Planificación</h4>
                  <div className="space-y-3">
                    <div>
                      <label className="text-sm font-medium text-gray-600">Tareas Planificadas</label>
                      <p className="text-gray-900">{viewingEvento.planificacion.tareasPlanificadas}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-600">Recursos</label>
                      <p className="text-gray-900">{viewingEvento.planificacion.recursos}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-600">Cronograma</label>
                      <p className="text-gray-900">{viewingEvento.planificacion.cronograma}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsViewDialogOpen(false)}>
              Cerrar
            </Button>
            {isAdmin && viewingEvento && (
              <Button onClick={() => {
                setIsViewDialogOpen(false)
                openEditDialog(viewingEvento)
              }}>
                Editar Evento
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

function ClientesSection({ clientes, searchTerm }: {
  clientes: Cliente[]
  searchTerm: string
}) {
  const [clientesList, setClientesList] = useState<Cliente[]>(clientes)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [editingCliente, setEditingCliente] = useState<Cliente | null>(null)
  const [loading, setLoading] = useState(false)
  const [newCliente, setNewCliente] = useState({
    nombre: "",
    email: "",
    password: "",
    telefono: "",
    direccion: "",
    rol: "CLIENTE" as "CLIENTE" | "PROVEEDOR" | "ADMIN"
  })

  // Actualizar la lista cuando cambien los props
  useEffect(() => {
    setClientesList(clientes)
  }, [clientes])

  const filteredClientes = clientesList.filter(cliente => 
    cliente.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    cliente.email.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleAddCliente = async () => {
    if (!newCliente.nombre || !newCliente.email || !newCliente.telefono || !newCliente.password) {
      toast.error("Por favor completa todos los campos obligatorios")
      return
    }

    setLoading(true)
    try {
      // Aquí iría la llamada a la API para crear el cliente
      // const response = await clientesService.crear(newCliente)
      
      // Simulación para demostrar funcionalidad
      const nuevoCliente: Cliente = {
        id: Date.now(), // ID temporal
        nombre: newCliente.nombre,
        email: newCliente.email,
        telefono: newCliente.telefono,
        direccion: newCliente.direccion,
        roles: [newCliente.rol],
        fechaRegistro: new Date().toISOString()
      }

      setClientesList(prev => [...prev, nuevoCliente])
      setNewCliente({ nombre: "", email: "", password: "", telefono: "", direccion: "", rol: "CLIENTE" })
      setIsAddDialogOpen(false)
      toast.success("Cliente agregado exitosamente")
    } catch (error) {
      console.error("Error al agregar cliente:", error)
      toast.error("Error al agregar el cliente")
    } finally {
      setLoading(false)
    }
  }

  const handleEditCliente = async () => {
    if (!editingCliente?.nombre || !editingCliente?.email || !editingCliente?.telefono) {
      toast.error("Por favor completa todos los campos obligatorios")
      return
    }

    setLoading(true)
    try {
      // Aquí iría la llamada a la API para actualizar el cliente
      // const response = await clientesService.actualizar(editingCliente.id, editingCliente)
      
      // Simulación para demostrar funcionalidad
      setClientesList(prev => 
        prev.map(cliente => 
          cliente.id === editingCliente.id ? editingCliente : cliente
        )
      )

      setEditingCliente(null)
      setIsEditDialogOpen(false)
      toast.success("Cliente actualizado exitosamente")
    } catch (error) {
      console.error("Error al actualizar cliente:", error)
      toast.error("Error al actualizar el cliente")
    } finally {
      setLoading(false)
    }
  }

  const openEditDialog = (cliente: Cliente) => {
    setEditingCliente({ 
      ...cliente,
      roles: cliente.roles || ["CLIENTE"] // Default rol si no tiene
    })
    setIsEditDialogOpen(true)
  }

  const handleDeleteCliente = async (clienteId: number) => {
    if (!confirm("¿Estás seguro de que quieres eliminar este cliente?")) {
      return
    }

    setLoading(true)
    try {
      // Aquí iría la llamada a la API para eliminar el cliente
      // await clientesService.eliminar(clienteId)
      
      // Simulación
      setClientesList(prev => prev.filter(cliente => cliente.id !== clienteId))
      toast.success("Cliente eliminado exitosamente")
    } catch (error) {
      console.error("Error al eliminar cliente:", error)
      toast.error("Error al eliminar el cliente")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Gestión de Clientes</h2>
        
        {/* Botón Agregar Cliente */}
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Agregar Cliente
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Agregar Nuevo Cliente</DialogTitle>
              <DialogDescription>
                Completa la información del nuevo cliente
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="nombre">Nombre completo *</Label>
                <Input
                  id="nombre"
                  value={newCliente.nombre}
                  onChange={(e) => setNewCliente(prev => ({ ...prev, nombre: e.target.value }))}
                  placeholder="Ej: Juan Pérez"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  value={newCliente.email}
                  onChange={(e) => setNewCliente(prev => ({ ...prev, email: e.target.value }))}
                  placeholder="Ej: juan.perez@email.com"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="password">Contraseña *</Label>
                <Input
                  id="password"
                  type="password"
                  value={newCliente.password}
                  onChange={(e) => setNewCliente(prev => ({ ...prev, password: e.target.value }))}
                  placeholder="Contraseña segura"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="telefono">Teléfono *</Label>
                <Input
                  id="telefono"
                  value={newCliente.telefono}
                  onChange={(e) => setNewCliente(prev => ({ ...prev, telefono: e.target.value }))}
                  placeholder="Ej: +51 999 888 777"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="rol">Rol *</Label>
                <Select 
                  value={newCliente.rol} 
                  onValueChange={(value: "CLIENTE" | "PROVEEDOR" | "ADMIN") => 
                    setNewCliente(prev => ({ ...prev, rol: value }))
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selecciona un rol" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="CLIENTE">Cliente</SelectItem>
                    <SelectItem value="PROVEEDOR">Proveedor</SelectItem>
                    <SelectItem value="ADMIN">Administrador</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="direccion">Dirección</Label>
                <Textarea
                  id="direccion"
                  value={newCliente.direccion}
                  onChange={(e) => setNewCliente(prev => ({ ...prev, direccion: e.target.value }))}
                  placeholder="Ej: Av. Principal 123, Lima"
                  className="min-h-[80px]"
                />
              </div>
            </div>
            <DialogFooter>
              <Button 
                variant="outline" 
                onClick={() => setIsAddDialogOpen(false)}
                disabled={loading}
              >
                Cancelar
              </Button>
              <Button 
                onClick={handleAddCliente}
                disabled={loading}
              >
                {loading ? "Agregando..." : "Agregar Cliente"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Clientes Registrados</CardTitle>
          <CardDescription>
            {filteredClientes.length} de {clientesList.length} clientes
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredClientes.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <Users className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>No se encontraron clientes</p>
                <p className="text-sm">
                  {searchTerm ? "Intenta con otros términos de búsqueda" : "Agrega tu primer cliente"}
                </p>
              </div>
            ) : (
              filteredClientes.map((cliente) => (
                <div key={cliente.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg">{cliente.nombre}</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-2">
                        <p className="text-gray-600 flex items-center gap-2">
                          <span className="text-xs">📧</span>
                          {cliente.email}
                        </p>
                        <p className="text-gray-600 flex items-center gap-2">
                          <span className="text-xs">📱</span>
                          {cliente.telefono}
                        </p>
                      </div>
                      {cliente.direccion && (
                        <p className="text-sm text-gray-500 mt-1 flex items-center gap-2">
                          <span className="text-xs">📍</span>
                          {cliente.direccion}
                        </p>
                      )}
                      {cliente.roles && cliente.roles.length > 0 && (
                        <div className="flex gap-2 mt-2">
                          {cliente.roles.map(role => (
                            <Badge key={role} variant="secondary" className="text-xs">
                              {role.replace("ROLE_", "")}
                            </Badge>
                          ))}
                        </div>
                      )}
                      {cliente.fechaRegistro && (
                        <p className="text-xs text-gray-400 mt-2">
                          Registrado: {new Date(cliente.fechaRegistro).toLocaleDateString('es-ES', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                          })}
                        </p>
                      )}
                    </div>
                    <div className="flex gap-2 ml-4">
                      <Button variant="outline" size="sm" disabled>
                        Ver Eventos
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => openEditDialog(cliente)}
                      >
                        Editar
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => handleDeleteCliente(cliente.id)}
                        className="text-red-600 hover:text-red-700 hover:bg-red-50"
                      >
                        Eliminar
                      </Button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>

      {/* Modal de Edición */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Editar Cliente</DialogTitle>
            <DialogDescription>
              Modifica la información del cliente
            </DialogDescription>
          </DialogHeader>
          {editingCliente && (
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="edit-nombre">Nombre completo *</Label>
                <Input
                  id="edit-nombre"
                  value={editingCliente.nombre}
                  onChange={(e) => setEditingCliente(prev => 
                    prev ? { ...prev, nombre: e.target.value } : null
                  )}
                  placeholder="Ej: Juan Pérez"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="edit-email">Email *</Label>
                <Input
                  id="edit-email"
                  type="email"
                  value={editingCliente.email}
                  onChange={(e) => setEditingCliente(prev => 
                    prev ? { ...prev, email: e.target.value } : null
                  )}
                  placeholder="Ej: juan.perez@email.com"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="edit-telefono">Teléfono *</Label>
                <Input
                  id="edit-telefono"
                  value={editingCliente.telefono}
                  onChange={(e) => setEditingCliente(prev => 
                    prev ? { ...prev, telefono: e.target.value } : null
                  )}
                  placeholder="Ej: +51 999 888 777"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="edit-rol">Rol *</Label>
                <Select 
                  value={editingCliente.roles?.[0] || "CLIENTE"} 
                  onValueChange={(value: "CLIENTE" | "PROVEEDOR" | "ADMIN") => 
                    setEditingCliente(prev => 
                      prev ? { ...prev, roles: [value] } : null
                    )
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selecciona un rol" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="CLIENTE">Cliente</SelectItem>
                    <SelectItem value="PROVEEDOR">Proveedor</SelectItem>
                    <SelectItem value="ADMIN">Administrador</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="edit-direccion">Dirección</Label>
                <Textarea
                  id="edit-direccion"
                  value={editingCliente.direccion || ""}
                  onChange={(e) => setEditingCliente(prev => 
                    prev ? { ...prev, direccion: e.target.value } : null
                  )}
                  placeholder="Ej: Av. Principal 123, Lima"
                  className="min-h-[80px]"
                />
              </div>
            </div>
          )}
          <DialogFooter>
            <Button 
              variant="outline" 
              onClick={() => {
                setIsEditDialogOpen(false)
                setEditingCliente(null)
              }}
              disabled={loading}
            >
              Cancelar
            </Button>
            <Button 
              onClick={handleEditCliente}
              disabled={loading}
            >
              {loading ? "Actualizando..." : "Actualizar Cliente"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

function ProveedoresSection({ encargados, searchTerm }: {
  encargados: Encargado[]
  searchTerm: string
}) {
  const [encargadosList, setEncargadosList] = useState<Encargado[]>(encargados)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [editingEncargado, setEditingEncargado] = useState<Encargado | null>(null)
  const [loading, setLoading] = useState(false)
  const [newEncargado, setNewEncargado] = useState({
    nombre: "",
    email: "",
    password: "",
    telefono: "",
    especialidad: "",
    experiencia: 0,
    disponible: true,
    rol: "PROVEEDOR" as "PROVEEDOR" | "ADMIN"
  })

  // Actualizar la lista cuando cambien los props
  useEffect(() => {
    setEncargadosList(encargados)
  }, [encargados])

  const filteredEncargados = encargadosList.filter(encargado => 
    encargado.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    encargado.especialidad.toLowerCase().includes(searchTerm.toLowerCase()) ||
    encargado.email.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleAddEncargado = async () => {
    if (!newEncargado.nombre || !newEncargado.email || !newEncargado.telefono || 
        !newEncargado.password || !newEncargado.especialidad) {
      toast.error("Por favor completa todos los campos obligatorios")
      return
    }

    setLoading(true)
    try {
      // Aquí iría la llamada a la API para crear el proveedor
      // const response = await encargadosService.crear(newEncargado)
      
      // Simulación para demostrar funcionalidad
      const nuevoEncargado: Encargado = {
        id: Date.now(), // ID temporal
        nombre: newEncargado.nombre,
        email: newEncargado.email,
        telefono: newEncargado.telefono,
        especialidad: newEncargado.especialidad,
        experiencia: newEncargado.experiencia,
        disponible: newEncargado.disponible,
        calificacionPromedio: 0,
        totalCalificaciones: 0
      }

      setEncargadosList(prev => [...prev, nuevoEncargado])
      setNewEncargado({
        nombre: "",
        email: "",
        password: "",
        telefono: "",
        especialidad: "",
        experiencia: 0,
        disponible: true,
        rol: "PROVEEDOR"
      })
      setIsAddDialogOpen(false)
      toast.success("Proveedor agregado exitosamente")
    } catch (error) {
      console.error("Error al agregar proveedor:", error)
      toast.error("Error al agregar el proveedor")
    } finally {
      setLoading(false)
    }
  }

  const handleEditEncargado = async () => {
    if (!editingEncargado?.nombre || !editingEncargado?.email || 
        !editingEncargado?.telefono || !editingEncargado?.especialidad) {
      toast.error("Por favor completa todos los campos obligatorios")
      return
    }

    setLoading(true)
    try {
      // Aquí iría la llamada a la API para actualizar el proveedor
      // const response = await encargadosService.actualizar(editingEncargado.id, editingEncargado)
      
      // Simulación para demostrar funcionalidad
      setEncargadosList(prev => 
        prev.map(encargado => 
          encargado.id === editingEncargado.id ? editingEncargado : encargado
        )
      )

      setEditingEncargado(null)
      setIsEditDialogOpen(false)
      toast.success("Proveedor actualizado exitosamente")
    } catch (error) {
      console.error("Error al actualizar proveedor:", error)
      toast.error("Error al actualizar el proveedor")
    } finally {
      setLoading(false)
    }
  }

  const openEditDialog = (encargado: Encargado) => {
    setEditingEncargado({ ...encargado })
    setIsEditDialogOpen(true)
  }

  const handleDeleteEncargado = async (encargadoId: number) => {
    if (!confirm("¿Estás seguro de que quieres eliminar este proveedor?")) {
      return
    }

    setLoading(true)
    try {
      // Aquí iría la llamada a la API para eliminar el proveedor
      // await encargadosService.eliminar(encargadoId)
      
      // Simulación
      setEncargadosList(prev => prev.filter(encargado => encargado.id !== encargadoId))
      toast.success("Proveedor eliminado exitosamente")
    } catch (error) {
      console.error("Error al eliminar proveedor:", error)
      toast.error("Error al eliminar el proveedor")
    } finally {
      setLoading(false)
    }
  }

  const toggleDisponibilidad = async (encargadoId: number) => {
    setLoading(true)
    try {
      // Aquí iría la llamada a la API para cambiar disponibilidad
      // await encargadosService.toggleDisponibilidad(encargadoId)
      
      // Simulación
      setEncargadosList(prev => 
        prev.map(encargado => 
          encargado.id === encargadoId 
            ? { ...encargado, disponible: !encargado.disponible }
            : encargado
        )
      )
      toast.success("Disponibilidad actualizada")
    } catch (error) {
      console.error("Error al actualizar disponibilidad:", error)
      toast.error("Error al actualizar disponibilidad")
    } finally {
      setLoading(false)
    }
  }

  const especialidades = [
    "Organizador de bodas",
    "Organizador de eventos corporativos",
    "Coordinador de fiestas",
    "Especialista en catering",
    "Decorador de eventos",
    "DJ y sonido",
    "Fotógrafo de eventos",
    "Coordinador de protocolo",
    "Especialista en quinceañeros",
    "Organizador de conferencias"
  ]

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Gestión de Proveedores</h2>
        
        {/* Botón Agregar Proveedor */}
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Agregar Proveedor
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Agregar Nuevo Proveedor</DialogTitle>
              <DialogDescription>
                Completa la información del nuevo proveedor de servicios
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4 max-h-[60vh] overflow-y-auto">
              <div className="grid gap-2">
                <Label htmlFor="prov-nombre">Nombre completo *</Label>
                <Input
                  id="prov-nombre"
                  value={newEncargado.nombre}
                  onChange={(e) => setNewEncargado(prev => ({ ...prev, nombre: e.target.value }))}
                  placeholder="Ej: María González"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="prov-email">Email *</Label>
                <Input
                  id="prov-email"
                  type="email"
                  value={newEncargado.email}
                  onChange={(e) => setNewEncargado(prev => ({ ...prev, email: e.target.value }))}
                  placeholder="Ej: maria.gonzalez@email.com"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="prov-password">Contraseña *</Label>
                <Input
                  id="prov-password"
                  type="password"
                  value={newEncargado.password}
                  onChange={(e) => setNewEncargado(prev => ({ ...prev, password: e.target.value }))}
                  placeholder="Contraseña segura"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="prov-telefono">Teléfono *</Label>
                <Input
                  id="prov-telefono"
                  value={newEncargado.telefono}
                  onChange={(e) => setNewEncargado(prev => ({ ...prev, telefono: e.target.value }))}
                  placeholder="Ej: +51 999 888 777"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="prov-especialidad">Especialidad *</Label>
                <Select 
                  value={newEncargado.especialidad} 
                  onValueChange={(value) => setNewEncargado(prev => ({ ...prev, especialidad: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selecciona una especialidad" />
                  </SelectTrigger>
                  <SelectContent>
                    {especialidades.map(esp => (
                      <SelectItem key={esp} value={esp}>{esp}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="prov-experiencia">Años de experiencia</Label>
                <Input
                  id="prov-experiencia"
                  type="number"
                  min="0"
                  max="50"
                  value={newEncargado.experiencia}
                  onChange={(e) => setNewEncargado(prev => ({ ...prev, experiencia: parseInt(e.target.value) || 0 }))}
                  placeholder="Ej: 5"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="prov-rol">Rol *</Label>
                <Select 
                  value={newEncargado.rol} 
                  onValueChange={(value: "PROVEEDOR" | "ADMIN") => 
                    setNewEncargado(prev => ({ ...prev, rol: value }))
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selecciona un rol" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="PROVEEDOR">Proveedor</SelectItem>
                    <SelectItem value="ADMIN">Administrador</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="prov-disponible"
                  checked={newEncargado.disponible}
                  onChange={(e) => setNewEncargado(prev => ({ ...prev, disponible: e.target.checked }))}
                  className="rounded"
                />
                <Label htmlFor="prov-disponible">Disponible para nuevos eventos</Label>
              </div>
            </div>
            <DialogFooter>
              <Button 
                variant="outline" 
                onClick={() => setIsAddDialogOpen(false)}
                disabled={loading}
              >
                Cancelar
              </Button>
              <Button 
                onClick={handleAddEncargado}
                disabled={loading}
              >
                {loading ? "Agregando..." : "Agregar Proveedor"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Proveedores de Servicios</CardTitle>
          <CardDescription>
            {filteredEncargados.length} de {encargadosList.length} proveedores
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredEncargados.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <UserCheck className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>No se encontraron proveedores</p>
                <p className="text-sm">
                  {searchTerm ? "Intenta con otros términos de búsqueda" : "Agrega tu primer proveedor"}
                </p>
              </div>
            ) : (
              filteredEncargados.map((encargado) => (
                <div key={encargado.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg">{encargado.nombre}</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-2">
                        <p className="text-gray-600 flex items-center gap-2">
                          <span className="text-xs">📧</span>
                          {encargado.email}
                        </p>
                        <p className="text-gray-600 flex items-center gap-2">
                          <span className="text-xs">📱</span>
                          {encargado.telefono}
                        </p>
                      </div>
                      <div className="flex gap-2 mt-2 flex-wrap">
                        <Badge 
                          variant={encargado.disponible ? "default" : "secondary"}
                          className="cursor-pointer"
                          onClick={() => toggleDisponibilidad(encargado.id)}
                        >
                          {encargado.disponible ? "✅ Disponible" : "❌ No Disponible"}
                        </Badge>
                        <Badge variant="outline">
                          🎯 {encargado.especialidad}
                        </Badge>
                        <Badge variant="outline">
                          📅 {encargado.experiencia} años exp.
                        </Badge>
                        {encargado.calificacionPromedio && encargado.calificacionPromedio > 0 && (
                          <Badge variant="outline">
                            ⭐ {encargado.calificacionPromedio.toFixed(1)}/5
                          </Badge>
                        )}
                      </div>
                    </div>
                    <div className="flex gap-2 ml-4">
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => openEditDialog(encargado)}
                      >
                        Editar
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => handleDeleteEncargado(encargado.id)}
                        className="text-red-600 hover:text-red-700 hover:bg-red-50"
                      >
                        Eliminar
                      </Button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>

      {/* Modal de Edición */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Editar Proveedor</DialogTitle>
            <DialogDescription>
              Modifica la información del proveedor
            </DialogDescription>
          </DialogHeader>
          {editingEncargado && (
            <div className="grid gap-4 py-4 max-h-[60vh] overflow-y-auto">
              <div className="grid gap-2">
                <Label htmlFor="edit-prov-nombre">Nombre completo *</Label>
                <Input
                  id="edit-prov-nombre"
                  value={editingEncargado.nombre}
                  onChange={(e) => setEditingEncargado(prev => 
                    prev ? { ...prev, nombre: e.target.value } : null
                  )}
                  placeholder="Ej: María González"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="edit-prov-email">Email *</Label>
                <Input
                  id="edit-prov-email"
                  type="email"
                  value={editingEncargado.email}
                  onChange={(e) => setEditingEncargado(prev => 
                    prev ? { ...prev, email: e.target.value } : null
                  )}
                  placeholder="Ej: maria.gonzalez@email.com"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="edit-prov-telefono">Teléfono *</Label>
                <Input
                  id="edit-prov-telefono"
                  value={editingEncargado.telefono}
                  onChange={(e) => setEditingEncargado(prev => 
                    prev ? { ...prev, telefono: e.target.value } : null
                  )}
                  placeholder="Ej: +51 999 888 777"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="edit-prov-especialidad">Especialidad *</Label>
                <Select 
                  value={editingEncargado.especialidad} 
                  onValueChange={(value) => setEditingEncargado(prev => 
                    prev ? { ...prev, especialidad: value } : null
                  )}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selecciona una especialidad" />
                  </SelectTrigger>
                  <SelectContent>
                    {especialidades.map(esp => (
                      <SelectItem key={esp} value={esp}>{esp}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="edit-prov-experiencia">Años de experiencia</Label>
                <Input
                  id="edit-prov-experiencia"
                  type="number"
                  min="0"
                  max="50"
                  value={editingEncargado.experiencia}
                  onChange={(e) => setEditingEncargado(prev => 
                    prev ? { ...prev, experiencia: parseInt(e.target.value) || 0 } : null
                  )}
                  placeholder="Ej: 5"
                />
              </div>
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="edit-prov-disponible"
                  checked={editingEncargado.disponible}
                  onChange={(e) => setEditingEncargado(prev => 
                    prev ? { ...prev, disponible: e.target.checked } : null
                  )}
                  className="rounded"
                />
                <Label htmlFor="edit-prov-disponible">Disponible para nuevos eventos</Label>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button 
              variant="outline" 
              onClick={() => {
                setIsEditDialogOpen(false)
                setEditingEncargado(null)
              }}
              disabled={loading}
            >
              Cancelar
            </Button>
            <Button 
              onClick={handleEditEncargado}
              disabled={loading}
            >
              {loading ? "Actualizando..." : "Actualizar Proveedor"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

function ReportesSection({ eventos, clientes, encargados }: {
  eventos: Evento[]
  clientes: Cliente[]
  encargados: Encargado[]
}) {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Reportes y Análisis</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Eventos por Mes</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{eventos.length}</p>
            <p className="text-sm text-muted-foreground">Total de eventos</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Ingresos</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">
              S/. {eventos.reduce((sum, evento) => sum + (evento.presupuesto || 0), 0).toLocaleString()}
            </p>
            <p className="text-sm text-muted-foreground">Presupuesto total</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Proveedores Activos</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">
              {encargados.filter(e => e.disponible).length}
            </p>
            <p className="text-sm text-muted-foreground">
              de {encargados.length} proveedores
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Generar Reportes</CardTitle>
          <CardDescription>Exportar datos en diferentes formatos</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Reporte de Eventos (PDF)
            </Button>
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Reporte de Clientes (Excel)
            </Button>
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Reporte Financiero (PDF)
            </Button>
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Reporte de Proveedores (Excel)
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function NotificacionesSection({ isAdmin }: { isAdmin: boolean }) {
  const [notifications] = useState([
    {
      id: 1,
      title: "Nuevo evento creado",
      description: "Se ha creado un evento para el 15 de diciembre",
      time: "Hace 2 horas",
      read: false
    },
    {
      id: 2,
      title: "Cliente registrado",
      description: "Nuevo cliente se ha registrado en el sistema",
      time: "Hace 4 horas",
      read: true
    }
  ])

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Notificaciones</h2>
        <Button variant="outline" size="sm">
          Marcar todo como leído
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Notificaciones Recientes</CardTitle>
          <CardDescription>Actividad reciente del sistema</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {notifications.map((notification) => (
              <div key={notification.id} className={cn(
                "p-4 border rounded-lg",
                !notification.read && "bg-blue-50 border-blue-200"
              )}>
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h4 className="font-medium">{notification.title}</h4>
                    <p className="text-sm text-gray-600 mt-1">{notification.description}</p>
                    <p className="text-xs text-gray-400 mt-2">{notification.time}</p>
                  </div>
                  {!notification.read && (
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function ComentariosSection({ isAdmin }: { isAdmin: boolean }) {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Comentarios y Feedback</h2>
      
      <Card>
        <CardHeader>
          <CardTitle>Comentarios Recientes</CardTitle>
          <CardDescription>Feedback de clientes sobre eventos</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-gray-500">
            <MessageSquare className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>No hay comentarios disponibles</p>
            <p className="text-sm">Los comentarios aparecerán cuando los clientes dejen feedback</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function ConfiguracionSection({ currentUser, isAdmin }: {
  currentUser: Usuario | null
  isAdmin: boolean
}) {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Configuración</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Mi Perfil</CardTitle>
            <CardDescription>Información personal</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium">Nombre</label>
              <Input value={currentUser?.nombre || ""} />
            </div>
            <div>
              <label className="text-sm font-medium">Email</label>
              <Input value={currentUser?.email || ""} type="email" />
            </div>
            <Button>Guardar Cambios</Button>
          </CardContent>
        </Card>

        {isAdmin && (
          <Card>
            <CardHeader>
              <CardTitle>Configuración del Sistema</CardTitle>
              <CardDescription>Ajustes generales</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium">Nombre de la Empresa</label>
                <Input value="Eventos Perú" />
              </div>
              <div>
                <label className="text-sm font-medium">Email de Contacto</label>
                <Input value="contacto@eventosperu.com" type="email" />
              </div>
              <Button>Guardar Configuración</Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}