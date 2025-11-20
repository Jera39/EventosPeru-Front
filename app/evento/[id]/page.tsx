"use client"

import { useEffect, useState } from "react"
import { useRouter, useParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  Calendar,
  MapPin,
  DollarSign,
  Clock,
  User,
  ArrowLeft,
  Heart,
  Cake,
  Building2,
  PartyPopper,
  GraduationCap,
  Gift,
  Briefcase,
} from "lucide-react"
import Link from "next/link"
import { eventosService, type Evento } from "@/lib/api"
import { ProtectedRoute } from "@/components/protected-route"
import { toast } from "sonner"

function EventoDetalleContent() {
  const router = useRouter()
  const params = useParams()
  const [evento, setEvento] = useState<Evento | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  const eventoId = Array.isArray(params.id) ? params.id[0] : params.id

  useEffect(() => {
    if (eventoId) {
      loadEventoDetalle()
    }
  }, [eventoId])

  const loadEventoDetalle = async () => {
    try {
      console.log("🔍 Cargando detalles del evento ID:", eventoId)
      const response = await eventosService.obtenerPorId(Number(eventoId))
      
      if (response.success && response.data) {
        console.log("✅ Evento obtenido:", response.data)
        setEvento(response.data)
      } else {
        console.error("❌ Error al obtener evento:", response.message)
        toast.error("No se pudo cargar el evento")
        router.push("/dashboard")
      }
    } catch (error: any) {
      console.error("❌ Error cargando evento:", error)
      toast.error("Error al cargar los detalles del evento")
      router.push("/dashboard")
    } finally {
      setIsLoading(false)
    }
  }

  const getEventoNombre = (evento: Evento) => {
    return evento.titulo || evento.nombre || "Sin título"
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
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const formatFechaCorta = (fecha: string) => {
    return new Date(fecha).toLocaleDateString("es-PE", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-muted-foreground">Cargando detalles del evento...</p>
        </div>
      </div>
    )
  }

  if (!evento) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Calendar className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-foreground mb-2">Evento no encontrado</h2>
          <p className="text-muted-foreground mb-6">El evento que buscas no existe o no tienes permisos para verlo.</p>
          <Link href="/dashboard">
            <Button>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Volver al Dashboard
            </Button>
          </Link>
        </div>
      </div>
    )
  }

  const nombreEvento = getEventoNombre(evento)
  const IconComponent = getEventIcon(nombreEvento)

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/dashboard" className="flex items-center space-x-2">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Volver al Dashboard
              </Button>
            </Link>
            <Badge variant={getEstadoBadgeVariant(evento.estado)}>
              {getEstadoLabel(evento.estado)}
            </Badge>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header del Evento */}
        <div className="mb-8">
          <div className="flex items-center space-x-4 mb-4">
            <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center">
              <IconComponent className={`w-8 h-8 ${getEventColor(nombreEvento)}`} />
            </div>
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-foreground mb-2">{nombreEvento}</h1>
              <p className="text-muted-foreground">
                {formatFechaCorta(evento.fechaInicio)} • {evento.ubicacion}
              </p>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Información Principal */}
          <div className="lg:col-span-2 space-y-6">
            {/* Descripción */}
            <Card>
              <CardHeader>
                <CardTitle>Descripción del Evento</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  {evento.descripcion || "No hay descripción disponible"}
                </p>
              </CardContent>
            </Card>

            {/* Fechas y Ubicación */}
            <Card>
              <CardHeader>
                <CardTitle>Fechas y Ubicación</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Calendar className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium">Fecha de Inicio</p>
                    <p className="text-sm text-muted-foreground">{formatFecha(evento.fechaInicio)}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Clock className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium">Fecha de Fin</p>
                    <p className="text-sm text-muted-foreground">{formatFecha(evento.fechaFin)}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium">Ubicación</p>
                    <p className="text-sm text-muted-foreground">{evento.ubicacion}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Panel Lateral */}
          <div className="space-y-6">
            {/* Información del Cliente */}
            <Card>
              <CardHeader>
                <CardTitle>Cliente</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center space-x-3">
                  <User className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium">{evento.clienteNombre}</p>
                    <p className="text-sm text-muted-foreground">ID: {evento.clienteId}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Presupuesto */}
            <Card>
              <CardHeader>
                <CardTitle>Presupuesto</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center space-x-3">
                  <DollarSign className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p className="text-2xl font-bold text-foreground">
                      S/. {evento.presupuesto.toLocaleString("es-PE", { minimumFractionDigits: 2 })}
                    </p>
                    <p className="text-sm text-muted-foreground">Presupuesto total</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Encargado */}
            <Card>
              <CardHeader>
                <CardTitle>Encargado</CardTitle>
              </CardHeader>
              <CardContent>
                {evento.encargadoNombre ? (
                  <div className="flex items-center space-x-3">
                    <User className="w-5 h-5 text-muted-foreground" />
                    <div>
                      <p className="font-medium">{evento.encargadoNombre}</p>
                      <p className="text-sm text-muted-foreground">ID: {evento.encargadoId}</p>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-4">
                    <User className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground">Aún no se ha asignado encargado</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Información del Sistema */}
            <Card>
              <CardHeader>
                <CardTitle>Información del Sistema</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <p className="text-sm font-medium">ID del Evento</p>
                  <p className="text-sm text-muted-foreground">#{evento.eventoId}</p>
                </div>
                {evento.fechaCreacion && (
                  <div>
                    <p className="text-sm font-medium">Fecha de Creación</p>
                    <p className="text-sm text-muted-foreground">{formatFecha(evento.fechaCreacion)}</p>
                  </div>
                )}
                <div>
                  <p className="text-sm font-medium">Estado</p>
                  <Badge variant={getEstadoBadgeVariant(evento.estado)} className="mt-1">
                    {getEstadoLabel(evento.estado)}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Acciones */}
        <div className="mt-8 flex justify-center">
          <Link href="/dashboard">
            <Button variant="outline" size="lg">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Volver al Dashboard
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default function EventoDetallePage() {
  return (
    <ProtectedRoute requiredRole="ROLE_CLIENTE">
      <EventoDetalleContent />
    </ProtectedRoute>
  )
}