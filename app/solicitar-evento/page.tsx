"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar, MapPin, DollarSign, Users, Clock, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { authService, eventosService, clientesService } from "@/lib/api"
import { ProtectedRoute } from "@/components/protected-route"
import { toast } from "sonner"

const tiposEvento = [
  { value: "BODA", label: "Boda" },
  { value: "CUMPLEANOS", label: "Cumpleaños" },
  { value: "CORPORATIVO", label: "Evento Corporativo" },
  { value: "QUINCEANOS", label: "Quinceañera" },
  { value: "GRADUACION", label: "Graduación" },
  { value: "BABY_SHOWER", label: "Baby Shower" },
  { value: "CONFERENCIA", label: "Conferencia" },
  { value: "OTRO", label: "Otro" },
]

function SolicitarEventoContent() {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [clienteId, setClienteId] = useState<number | null>(null)
  const [formData, setFormData] = useState({
    nombre: "",
    descripcion: "",
    tipoEvento: "",
    fechaInicio: "",
    fechaFin: "",
    ubicacion: "",
    presupuesto: "",
    numeroAsistentes: "",
    detallesPlanificacion: "",
    serviciosRequeridos: "",
  })

  useEffect(() => {
    loadClienteData()
  }, [])

  const loadClienteData = async () => {
    try {
      const currentUser = authService.getCurrentUser()
      console.log("👤 Usuario actual obtenido:", currentUser)
      
      if (!currentUser) {
        console.error("❌ No hay usuario en localStorage")
        router.push("/login")
        return
      }

      if (!currentUser.usuarioId && !currentUser.id) {
        console.error("❌ El usuario no tiene usuarioId ni id:", currentUser)
        toast.error("El usuario no tiene ID válido")
        return
      }

      // El backend ahora incluye clienteId directamente en la respuesta de login/registro
      if (currentUser.clienteId) {
        console.log("✅ Cliente ID obtenido del usuario:", currentUser.clienteId)
        setClienteId(currentUser.clienteId)
        toast.success("Perfil de cliente cargado")
        return
      } else {
        console.error("❌ No hay clienteId en el usuario guardado")
        toast.error("No se ha identificado tu perfil de cliente. Por favor inicia sesión nuevamente.")
        router.push("/login")
      }
    } catch (error: any) {
      console.error("❌ Error general:", error)
      toast.error("Error inesperado. Por favor recarga la página.")
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSelectChange = (value: string) => {
    setFormData((prev) => ({ ...prev, tipoEvento: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!clienteId) {
      toast.error("No se ha identificado tu perfil de cliente")
      return
    }

    if (
      !formData.nombre ||
      !formData.descripcion ||
      !formData.tipoEvento ||
      !formData.fechaInicio ||
      !formData.fechaFin ||
      !formData.ubicacion ||
      !formData.presupuesto ||
      !formData.numeroAsistentes
    ) {
      toast.error("Por favor completa todos los campos obligatorios")
      return
    }

    if (new Date(formData.fechaFin) < new Date(formData.fechaInicio)) {
      toast.error("La fecha de fin no puede ser anterior a la fecha de inicio")
      return
    }

    setIsSubmitting(true)

    try {
      // Validar que clienteId sea un número
      console.log("🔍 Validando clienteId antes de enviar...")
      console.log("   clienteId:", clienteId)
      console.log("   Tipo:", typeof clienteId)
      console.log("   Es número?", typeof clienteId === 'number')
      
      if (typeof clienteId !== 'number' || isNaN(clienteId)) {
        console.error("❌ clienteId no es un número válido:", clienteId)
        toast.error("Error: ID de cliente inválido. Por favor recarga la página.")
        setIsSubmitting(false)
        return
      }
      
      // Convertir fechas a formato ISO 8601 con hora (backend espera: "2025-12-25T18:00:00")
      // Input date da "2025-12-25", necesitamos agregar hora
      const fechaInicioISO = `${formData.fechaInicio}T00:00:00`
      const fechaFinISO = `${formData.fechaFin}T23:59:59`
      
      // Preparar la fecha de planificación (hoy con hora actual en formato ISO)
      const fechaPlanificacion = new Date().toISOString().split('.')[0] // "2025-10-15T14:30:00"
      
      // Construir la descripción de tareas planificadas
      const tareasPlanificadas = `
Evento: ${formData.nombre}
Tipo: ${tiposEvento.find(t => t.value === formData.tipoEvento)?.label || formData.tipoEvento}
Asistentes: ${formData.numeroAsistentes}
${formData.detallesPlanificacion ? `Detalles: ${formData.detallesPlanificacion}` : ''}
      `.trim()
      
      // Recursos basados en servicios requeridos
      const recursos = formData.serviciosRequeridos || `
- Personal de logística
- Equipamiento básico
- Coordinación general
      `.trim()
      
      // Cronograma básico
      const cronograma = `
Fecha inicio: ${formData.fechaInicio}
Fecha fin: ${formData.fechaFin}
Ubicación: ${formData.ubicacion}
Presupuesto: S/. ${formData.presupuesto}
      `.trim()

      const eventoData = {
        nombre: formData.nombre,
        descripcion: formData.descripcion,
        fechaInicio: fechaInicioISO,  // Ahora con formato ISO completo
        fechaFin: fechaFinISO,  // Ahora con formato ISO completo
        ubicacion: formData.ubicacion,
        presupuesto: parseFloat(formData.presupuesto),
        clienteId: clienteId,  // Este debe ser un número puro
        planificacion: {
          tareasPlanificadas: tareasPlanificadas,
          fechaPlanificacion: fechaPlanificacion,  // Ahora con formato ISO completo
          recursos: recursos,
          cronograma: cronograma,
        },
      }

      console.log("📤 Enviando evento al servidor...")
      console.log("   Nombre:", eventoData.nombre)
      console.log("   Cliente ID:", eventoData.clienteId, "(tipo:", typeof eventoData.clienteId, ")")
      console.log("   Presupuesto:", eventoData.presupuesto)
      console.log("📦 Objeto completo:", eventoData)
      
      const response = await eventosService.crear(eventoData)
      console.log("📥 Respuesta del servidor:", response)

      if (response.success) {
        toast.success("¡Evento solicitado exitosamente!")
        router.push("/dashboard")
      } else {
        toast.error(response.message || "Error al crear el evento")
      }
    } catch (error: any) {
      console.error("❌ Error al solicitar evento:", error)
      console.error("❌ Detalles del error:", {
        message: error.message,
        response: error.response?.data,
        status: error.response?.status,
        statusText: error.response?.statusText
      })
      
      // Mostrar el mensaje del backend si existe
      const errorMessage = error.response?.data?.message || error.response?.data?.error || error.message || "Error al procesar tu solicitud"
      toast.error(errorMessage)
    } finally {
      setIsSubmitting(false)
    }
  }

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
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Solicitar Nuevo Evento</h1>
          <p className="text-muted-foreground">
            Completa el formulario con los detalles de tu evento y nos pondremos en contacto contigo
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle>Información del Evento</CardTitle>
              <CardDescription>Proporciona los detalles principales de tu evento</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="nombre">
                    Nombre del Evento <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="nombre"
                    name="nombre"
                    placeholder="Ej: Boda de Juan y María"
                    value={formData.nombre}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="tipoEvento">
                    Tipo de Evento <span className="text-destructive">*</span>
                  </Label>
                  <Select value={formData.tipoEvento} onValueChange={handleSelectChange}>
                    <SelectTrigger id="tipoEvento">
                      <SelectValue placeholder="Selecciona un tipo" />
                    </SelectTrigger>
                    <SelectContent>
                      {tiposEvento.map((tipo) => (
                        <SelectItem key={tipo.value} value={tipo.value}>
                          {tipo.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="descripcion">
                  Descripción <span className="text-destructive">*</span>
                </Label>
                <Textarea
                  id="descripcion"
                  name="descripcion"
                  placeholder="Describe tu evento en detalle..."
                  value={formData.descripcion}
                  onChange={handleInputChange}
                  rows={4}
                  required
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="fechaInicio">
                    <Calendar className="w-4 h-4 inline mr-2" />
                    Fecha de Inicio <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="fechaInicio"
                    name="fechaInicio"
                    type="date"
                    value={formData.fechaInicio}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="fechaFin">
                    <Calendar className="w-4 h-4 inline mr-2" />
                    Fecha de Fin <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="fechaFin"
                    name="fechaFin"
                    type="date"
                    value={formData.fechaFin}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="ubicacion">
                  <MapPin className="w-4 h-4 inline mr-2" />
                  Ubicación <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="ubicacion"
                  name="ubicacion"
                  placeholder="Ej: Hotel Los Jardines, Lima"
                  value={formData.ubicacion}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="presupuesto">
                    <DollarSign className="w-4 h-4 inline mr-2" />
                    Presupuesto (S/.) <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="presupuesto"
                    name="presupuesto"
                    type="number"
                    step="0.01"
                    min="0"
                    placeholder="5000.00"
                    value={formData.presupuesto}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="numeroAsistentes">
                    <Users className="w-4 h-4 inline mr-2" />
                    Número de Asistentes <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="numeroAsistentes"
                    name="numeroAsistentes"
                    type="number"
                    min="1"
                    placeholder="100"
                    value={formData.numeroAsistentes}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="mt-6 border-border/50">
            <CardHeader>
              <CardTitle>Planificación Adicional</CardTitle>
              <CardDescription>Información extra para organizar mejor tu evento (opcional)</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="detallesPlanificacion">Detalles de Planificación</Label>
                <Textarea
                  id="detallesPlanificacion"
                  name="detallesPlanificacion"
                  placeholder="Agenda, cronograma, actividades especiales..."
                  value={formData.detallesPlanificacion}
                  onChange={handleInputChange}
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="serviciosRequeridos">Servicios Requeridos</Label>
                <Textarea
                  id="serviciosRequeridos"
                  name="serviciosRequeridos"
                  placeholder="Catering, fotografía, decoración, música..."
                  value={formData.serviciosRequeridos}
                  onChange={handleInputChange}
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>

          <div className="mt-8 flex items-center justify-between">
            <Link href="/dashboard">
              <Button type="button" variant="outline">
                Cancelar
              </Button>
            </Link>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Clock className="w-4 h-4 mr-2 animate-spin" />
                  Procesando...
                </>
              ) : (
                <>
                  <Calendar className="w-4 h-4 mr-2" />
                  Solicitar Evento
                </>
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default function SolicitarEventoPage() {
  return (
    <ProtectedRoute requiredRole="ROLE_CLIENTE">
      <SolicitarEventoContent />
    </ProtectedRoute>
  )
}
