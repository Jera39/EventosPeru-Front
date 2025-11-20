"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Calendar,
  Clock,
  CheckCircle,
  MessageSquare,
  LogOut,
  Heart,
  Cake,
  Building2,
  PartyPopper,
  GraduationCap,
  Gift,
  Briefcase,
} from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { authService, eventosService, clientesService, type Evento, type Cliente } from "@/lib/api"
import { ProtectedRoute } from "@/components/protected-route"
import { toast } from "sonner"

function DashboardContent() {
  const router = useRouter()
  const [usuario, setUsuario] = useState<any>(null)
  const [cliente, setCliente] = useState<Cliente | null>(null)
  const [eventos, setEventos] = useState<Evento[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    loadDashboardData()
  }, [])

  const loadDashboardData = async () => {
    try {
      const currentUser = authService.getCurrentUser()
      if (!currentUser) {
        router.push("/login")
        return
      }
      
      setUsuario(currentUser)

      // Verificar que tenemos el clienteId del usuario
      if (!currentUser.clienteId) {
        console.error("❌ No se encontró clienteId en el usuario")
        toast.error("No se pudo identificar tu perfil de cliente")
        return
      }

      console.log("🔍 Cargando eventos para clienteId:", currentUser.clienteId)

      // Obtener todos los eventos y filtrar por clienteId
      const eventosResponse = await eventosService.obtenerTodos()
      if (eventosResponse.success && eventosResponse.data) {
        console.log("📦 Todos los eventos obtenidos:", eventosResponse.data)
        
        // Filtrar eventos del cliente actual
        const eventosDelCliente = eventosResponse.data.filter(evento => evento.clienteId === currentUser.clienteId)
        console.log("✅ Eventos filtrados del cliente:", eventosDelCliente)
        
        setEventos(eventosDelCliente)
      }

      // También intentamos obtener información del cliente si la necesitamos
      try {
        const clienteResponse = await clientesService.obtenerPorUsuarioId(currentUser.usuarioId || currentUser.id)
        if (clienteResponse.success && clienteResponse.data) {
          setCliente(clienteResponse.data)
        }
      } catch (clienteError) {
        console.warn("⚠️ No se pudo obtener información del cliente:", clienteError)
      }
    } catch (error: any) {
      console.error("Error cargando dashboard:", error)
      toast.error("Error al cargar los eventos")
    } finally {
      setIsLoading(false)
    }
  }

  const handleLogout = () => {
    authService.logout()
    toast.success("Sesión cerrada exitosamente")
    router.push("/")
  }

  const getEventIcon = (nombre: string) => {
    const nombreLower = nombre.toLowerCase()
    if (nombreLower.includes("boda")) return Heart
    if (nombreLower.includes("cumpleaños") || nombreLower.includes("cumpleanos")) return Cake
    if (nombreLower.includes("corporativo") || nombreLower.includes("empresa")) return Building2
    if (nombreLower.includes("quinceañ") || nombreLower.includes("quincean")) return PartyPopper
    if (nombreLower.includes("graduación") || nombreLower.includes("graduacion")) return GraduationCap
    if (nombreLower.includes("baby") || nombreLower.includes("shower")) return Gift
    if (nombreLower.includes("conferencia") || nombreLower.includes("seminario")) return Briefcase
    return Calendar
  }

  const getEventColor = (nombre: string) => {
    const nombreLower = nombre.toLowerCase()
    if (nombreLower.includes("boda")) return "text-rose-600"
    if (nombreLower.includes("cumpleaños") || nombreLower.includes("cumpleanos")) return "text-pink-600"
    if (nombreLower.includes("corporativo")) return "text-blue-600"
    if (nombreLower.includes("quinceañ")) return "text-emerald-600"
    return "text-purple-600"
  }

  const getEstadoBadgeVariant = (estado?: string) => {
    switch (estado) {
      case "EN_EJECUCION":
        return "secondary" as const
      case "FINALIZADO":
        return "default" as const
      case "CANCELADO":
        return "destructive" as const
      default:
        return "outline" as const
    }
  }

  const getEstadoLabel = (estado?: string) => {
    switch (estado) {
      case "PENDIENTE":
        return "Pendiente"
      case "EN_EJECUCION":
        return "En Ejecución"
      case "FINALIZADO":
        return "Finalizado"
      case "CANCELADO":
        return "Cancelado"
      default:
        return "Desconocido"
    }
  }

  const formatFecha = (fecha: string) => {
    return new Date(fecha).toLocaleDateString("es-PE", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  // Función para obtener el nombre del evento (titulo o nombre)
  const getEventoNombre = (evento: Evento) => {
    return evento.titulo || evento.nombre || "Sin título"
  }

  const eventosActivos = eventos.filter((e) => e.estado === "PENDIENTE" || e.estado === "EN_EJECUCION")
  const eventosFinalizados = eventos.filter((e) => e.estado === "FINALIZADO")
  const eventosPendientes = eventos.filter((e) => e.estado === "PENDIENTE")  // Solo eventos pendientes para "Próximos Eventos"

  console.log("📊 Resumen de eventos:")
  console.log("   Total eventos:", eventos.length)
  console.log("   Eventos activos:", eventosActivos.length)
  console.log("   Eventos finalizados:", eventosFinalizados.length)
  console.log("   Eventos pendientes:", eventosPendientes.length)

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-muted-foreground">Cargando dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <Calendar className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">Panel del Cliente</h1>
                <p className="text-xs text-muted-foreground">Gestiona tus eventos</p>
              </div>
            </Link>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" onClick={handleLogout}>
                <LogOut className="w-4 h-4 mr-2" />
                Cerrar Sesión
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            ¡Hola, {usuario?.nombre || "Usuario"}! 
          </h1>
          <p className="text-muted-foreground">Aquí tienes un resumen de tus eventos y actividades recientes.</p>
        </div>

        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Eventos Activos</p>
                  <p className="text-2xl font-bold text-foreground">{eventosActivos.length}</p>
                </div>
                <Calendar className="w-8 h-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">En Ejecución</p>
                  <p className="text-2xl font-bold text-foreground">
                    {eventos.filter((e) => e.estado === "EN_EJECUCION").length}
                  </p>
                </div>
                <Clock className="w-8 h-8 text-amber-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Completados</p>
                  <p className="text-2xl font-bold text-foreground">{eventosFinalizados.length}</p>
                </div>
                <CheckCircle className="w-8 h-8 text-emerald-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Eventos</p>
                  <p className="text-2xl font-bold text-foreground">{eventos.length}</p>
                </div>
                <MessageSquare className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="eventos" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="eventos">Mis Eventos</TabsTrigger>
            <TabsTrigger value="historial">Historial</TabsTrigger>
            <TabsTrigger value="calendario">Próximos Eventos</TabsTrigger>
          </TabsList>

          <TabsContent value="eventos" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-foreground">Eventos Activos</h2>
              <Link href="/solicitar-evento">
                <Button>
                  <Calendar className="w-4 h-4 mr-2" />
                  Solicitar Nuevo Evento
                </Button>
              </Link>
            </div>

            {eventosActivos.length === 0 ? (
              <Card className="border-border/50">
                <CardContent className="p-12 text-center">
                  <Calendar className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-foreground mb-2">No tienes eventos activos</h3>
                  <p className="text-muted-foreground mb-6">
                    Solicita tu primer evento y empecemos a planificar juntos
                  </p>
                  <Link href="/solicitar-evento">
                    <Button>
                      <Calendar className="w-4 h-4 mr-2" />
                      Solicitar Evento
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-6">
                {eventosActivos.map((evento) => {
                  const nombreEvento = getEventoNombre(evento)
                  const IconComponent = getEventIcon(nombreEvento)
                  return (
                    <Link key={evento.eventoId} href={`/evento/${evento.eventoId}`}>
                      <Card className="border-border/50 hover:shadow-md transition-shadow cursor-pointer">
                        <CardHeader>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                                <IconComponent className={`w-6 h-6 ${getEventColor(nombreEvento)}`} />
                              </div>
                              <div>
                                <CardTitle className="text-lg">{nombreEvento}</CardTitle>
                                <CardDescription>
                                  {formatFecha(evento.fechaInicio)} • {evento.ubicacion}
                              </CardDescription>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Badge variant={getEstadoBadgeVariant(evento.estado)}>
                              {getEstadoLabel(evento.estado)}
                            </Badge>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <p className="text-sm text-muted-foreground">{evento.descripcion}</p>
                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                              <span className="text-muted-foreground">Presupuesto:</span>
                              <span className="ml-2 font-medium">S/. {evento.presupuesto.toFixed(2)}</span>
                            </div>
                            {evento.encargadoNombre && (
                              <div>
                                <span className="text-muted-foreground">Encargado:</span>
                                <span className="ml-2 font-medium">{evento.encargadoNombre}</span>
                              </div>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                  )
                })}
              </div>
            )}
          </TabsContent>

          <TabsContent value="historial" className="space-y-6">
            <h2 className="text-2xl font-bold text-foreground">Historial de Eventos</h2>
            {eventosFinalizados.length === 0 ? (
              <Card className="border-border/50">
                <CardContent className="p-12 text-center">
                  <CheckCircle className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-foreground mb-2">No hay eventos finalizados</h3>
                  <p className="text-muted-foreground">
                    Cuando tus eventos finalicen, aparecerán aquí para que puedas revisarlos
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-4">
                {eventosFinalizados.map((evento) => (
                  <Link key={evento.eventoId} href={`/evento/${evento.eventoId}`}>
                    <Card className="border-border/50 hover:shadow-md transition-shadow cursor-pointer">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="font-semibold text-foreground">{getEventoNombre(evento)}</h3>
                            <p className="text-sm text-muted-foreground">
                              {formatFecha(evento.fechaInicio)} • {evento.ubicacion}
                            </p>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Badge variant="outline">Finalizado</Badge>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="calendario" className="space-y-6">
            <h2 className="text-2xl font-bold text-foreground">Próximos Eventos</h2>
            <Card className="border-border/50">
              <CardContent className="p-6">
                {eventosPendientes.length === 0 ? (
                  <div className="text-center py-8">
                    <Calendar className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">No hay eventos pendientes próximamente</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {eventosPendientes
                      .sort((a, b) => new Date(a.fechaInicio).getTime() - new Date(b.fechaInicio).getTime())
                      .map((evento) => {
                        const nombreEvento = getEventoNombre(evento)
                        const IconComponent = getEventIcon(nombreEvento)
                        return (
                          <Link key={evento.eventoId} href={`/evento/${evento.eventoId}`}>
                            <div className="flex items-center space-x-4 p-4 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer">
                              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                                <IconComponent className={`w-6 h-6 ${getEventColor(nombreEvento)}`} />
                              </div>
                              <div className="flex-1">
                                <h3 className="font-semibold text-foreground">{nombreEvento}</h3>
                                <p className="text-sm text-muted-foreground">
                                  {formatFecha(evento.fechaInicio)} • {evento.ubicacion}
                                </p>
                              </div>
                              <Badge variant={getEstadoBadgeVariant(evento.estado)}>
                                {getEstadoLabel(evento.estado)}
                              </Badge>
                            </div>
                          </Link>
                        )
                      })}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

export default function DashboardPage() {
  return (
    <ProtectedRoute requiredRole="ROLE_CLIENTE">
      <DashboardContent />
    </ProtectedRoute>
  )
}
