"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Heart,
  Sparkles,
  Calendar,
  Building2,
  Users,
  Cake,
  Gift,
  PartyPopper,
  Briefcase,
  GraduationCap,
  Star,
  Award,
} from "lucide-react"
import Link from "next/link"
import { encargadosService, type Encargado } from "@/lib/api"
import { toast } from "sonner"

export default function ServiciosPage() {
  const [encargados, setEncargados] = useState<Encargado[]>([])
  const [isLoadingEncargados, setIsLoadingEncargados] = useState(true)

  useEffect(() => {
    loadEncargados()
  }, [])

  const loadEncargados = async () => {
    try {
      const response = await encargadosService.obtenerDisponibles()
      if (response.success && response.data) {
        setEncargados(response.data)
      }
    } catch (error) {
      console.error("Error cargando encargados:", error)
      // No mostramos error para no molestar al usuario
    } finally {
      setIsLoadingEncargados(false)
    }
  }
  const servicios = [
    {
      id: "bodas",
      title: "Bodas",
      description: "Ceremonias elegantes y recepciones memorables",
      icon: Heart,
      color: "text-rose-600",
      bgColor: "bg-rose-50",
      features: [
        "Planificación completa",
        "Decoración personalizada",
        "Coordinación del día",
        "Fotografía y video",
        "Catering gourmet",
        "Música y entretenimiento",
      ],
      precio: "Desde S/. 8,000",
    },
    {
      id: "cumpleanos",
      title: "Cumpleaños",
      description: "Celebraciones divertidas para todas las edades",
      icon: Cake,
      color: "text-pink-600",
      bgColor: "bg-pink-50",
      features: [
        "Temáticas personalizadas",
        "Entretenimiento",
        "Catering especializado",
        "Animación infantil",
        "Decoración temática",
        "Tortas personalizadas",
      ],
      precio: "Desde S/. 1,500",
    },
    {
      id: "aniversarios",
      title: "Aniversarios",
      description: "Celebraciones íntimas y significativas",
      icon: Calendar,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
      features: [
        "Ambientación romántica",
        "Cenas especiales",
        "Música en vivo",
        "Regalos sorpresa",
        "Fotografía profesional",
        "Decoración elegante",
      ],
      precio: "Desde S/. 2,500",
    },
    {
      id: "corporativos",
      title: "Eventos Corporativos",
      description: "Eventos empresariales profesionales",
      icon: Building2,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      features: [
        "Conferencias",
        "Team building",
        "Lanzamientos",
        "Integraciones",
        "Catering ejecutivo",
        "Tecnología audiovisual",
      ],
      precio: "Desde S/. 3,000",
    },
    {
      id: "quinceanos",
      title: "Quinceañeros",
      description: "Celebraciones especiales de 15 años",
      icon: PartyPopper,
      color: "text-emerald-600",
      bgColor: "bg-emerald-50",
      features: [
        "Ceremonia religiosa",
        "Fiesta de gala",
        "Vals tradicional",
        "Fotografía profesional",
        "Vestido y maquillaje",
        "Decoración temática",
      ],
      precio: "Desde S/. 5,000",
    },
    {
      id: "graduaciones",
      title: "Graduaciones",
      description: "Celebra tus logros académicos",
      icon: GraduationCap,
      color: "text-indigo-600",
      bgColor: "bg-indigo-50",
      features: [
        "Ceremonia de grados",
        "Recepción familiar",
        "Fotografía académica",
        "Catering especializado",
        "Decoración institucional",
        "Entretenimiento",
      ],
      precio: "Desde S/. 2,000",
    },
    {
      id: "baby-shower",
      title: "Baby Shower",
      description: "Celebraciones para la llegada del bebé",
      icon: Gift,
      color: "text-yellow-600",
      bgColor: "bg-yellow-50",
      features: [
        "Decoración temática",
        "Juegos interactivos",
        "Mesa de dulces",
        "Fotografía especializada",
        "Catering saludable",
        "Regalos sorpresa",
      ],
      precio: "Desde S/. 1,200",
    },
    {
      id: "conferencias",
      title: "Conferencias y Seminarios",
      description: "Eventos educativos y profesionales",
      icon: Briefcase,
      color: "text-teal-600",
      bgColor: "bg-teal-50",
      features: [
        "Auditorio equipado",
        "Tecnología audiovisual",
        "Transmisión en vivo",
        "Catering de coffee break",
        "Material promocional",
        "Registro de asistentes",
      ],
      precio: "Desde S/. 4,000",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">EVENTOS PERU</h1>
                <p className="text-xs text-muted-foreground">Creando momentos inolvidables</p>
              </div>
            </Link>
            <nav className="hidden md:flex items-center space-x-6">
              <Link href="/" className="text-foreground hover:text-primary transition-colors">
                Inicio
              </Link>
              <Link href="/servicios" className="text-primary font-medium">
                Servicios
              </Link>
              <Link href="/login" className="text-foreground hover:text-primary transition-colors">
                <Button variant="outline" size="sm">
                  Iniciar Sesión
                </Button>
              </Link>
              <Link href="/registro" className="text-foreground hover:text-primary transition-colors">
                <Button size="sm">Registrarse</Button>
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-br from-card to-background">
        <div className="container mx-auto px-4 text-center">
          <Badge className="mb-6 bg-primary/10 text-primary border-primary/20">✨ Catálogo Completo de Servicios</Badge>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
            Nuestros Servicios
            <span className="text-primary block">Especializados</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty">
            Descubre todos nuestros servicios de organización de eventos. Cada celebración es única y merece atención
            personalizada.
          </p>
        </div>
      </section>

      {/* Servicios Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {servicios.map((servicio) => {
              const IconComponent = servicio.icon
              return (
                <Card
                  key={servicio.id}
                  className="group hover:shadow-lg transition-all duration-300 border-border/50 h-full"
                >
                  <CardHeader className="text-center pb-4">
                    <div
                      className={`w-16 h-16 ${servicio.bgColor} rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}
                    >
                      <IconComponent className={`w-8 h-8 ${servicio.color}`} />
                    </div>
                    <CardTitle className="text-xl">{servicio.title}</CardTitle>
                    <CardDescription>{servicio.description}</CardDescription>
                    <Badge variant="secondary" className="mt-2">
                      {servicio.precio}
                    </Badge>
                  </CardHeader>
                  <CardContent className="flex-1">
                    <ul className="text-sm text-muted-foreground space-y-2 mb-4">
                      {servicio.features.map((feature, index) => (
                        <li key={index}>• {feature}</li>
                      ))}
                    </ul>
                    <Link href="/solicitar-evento">
                      <Button className="w-full mt-auto" size="sm">
                        Solicitar Cotización
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Encargados Disponibles Section */}
      {encargados.length > 0 && (
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <Badge className="mb-6 bg-primary/10 text-primary border-primary/20">
                ✨ Nuestro Equipo Profesional
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Encargados Disponibles
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Conoce a nuestros expertos en organización de eventos, cada uno especializado en crear experiencias
                únicas
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {encargados.slice(0, 6).map((encargado) => (
                <Card key={encargado.id} className="border-border/50 hover:shadow-lg transition-all">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="text-lg mb-1">{encargado.nombre}</CardTitle>
                        <Badge variant="secondary" className="text-xs">
                          {encargado.especialidad}
                        </Badge>
                      </div>
                      {encargado.disponible && (
                        <Badge variant="default" className="bg-emerald-600">
                          Disponible
                        </Badge>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                      <Award className="w-4 h-4" />
                      <span>{encargado.experiencia} años de experiencia</span>
                    </div>

                    {encargado.calificacionPromedio && (
                      <div className="flex items-center space-x-2">
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-4 h-4 ${
                                i < Math.floor(encargado.calificacionPromedio || 0)
                                  ? "fill-primary text-primary"
                                  : "text-muted-foreground"
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-sm font-medium">
                          {encargado.calificacionPromedio.toFixed(1)}
                        </span>
                        {encargado.totalCalificaciones && (
                          <span className="text-sm text-muted-foreground">
                            ({encargado.totalCalificaciones} opiniones)
                          </span>
                        )}
                      </div>
                    )}

                    <p className="text-sm text-muted-foreground">
                      Especialista en {encargado.especialidad.toLowerCase()} con amplia experiencia en eventos de
                      alta calidad.
                    </p>

                    <Link href="/solicitar-evento">
                      <Button variant="outline" className="w-full" size="sm">
                        Solicitar Cotización
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>

            {encargados.length > 6 && (
              <div className="text-center mt-8">
                <p className="text-sm text-muted-foreground">
                  Y {encargados.length - 6} especialistas más disponibles para tu evento
                </p>
              </div>
            )}
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-20 bg-primary/5">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">¿No encuentras lo que buscas?</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Contáctanos para eventos personalizados. Nos adaptamos a tus necesidades específicas.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/solicitar-evento">
              <Button size="lg" className="text-lg px-8">
                <Users className="w-5 h-5 mr-2" />
                Contactar Ahora
              </Button>
            </Link>
            <Button variant="outline" size="lg" className="text-lg px-8 bg-transparent">
              Ver Galería
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
