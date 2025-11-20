import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, Calendar, Users, MapPin, Phone, Mail, Heart, Sparkles, Building2 } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">EVENTOS PERU</h1>
                <p className="text-xs text-muted-foreground">Creando momentos inolvidables</p>
              </div>
            </div>
            <nav className="hidden md:flex items-center space-x-6">
              <Link href="/servicios" className="text-foreground hover:text-primary transition-colors">
                Servicios
              </Link>
              <a href="#testimonios" className="text-foreground hover:text-primary transition-colors">
                Testimonios
              </a>
              <a href="#contacto" className="text-foreground hover:text-primary transition-colors">
                Contacto
              </a>
              <Link href="/login">
                <Button variant="outline" size="sm">
                  Iniciar Sesión
                </Button>
              </Link>
              <Link href="/registro">
                <Button size="sm">Registrarse</Button>
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-card to-background">
        <div className="container mx-auto px-4 text-center">
          <Badge className="mb-6 bg-primary/10 text-primary border-primary/20">
            ✨ Especialistas en Eventos Únicos
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance">
            Hacemos Realidad Tus
            <span className="text-primary block">Eventos Soñados</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty">
            Desde bodas elegantes hasta celebraciones corporativas, creamos experiencias únicas que reflejan tu
            personalidad y superan tus expectativas.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/solicitar-evento">
              <Button size="lg" className="text-lg px-8">
                <Calendar className="w-5 h-5 mr-2" />
                Solicitar Evento
              </Button>
            </Link>
            <Link href="/servicios">
              <Button variant="outline" size="lg" className="text-lg px-8 bg-transparent">
                Ver Catálogo
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Tipos de Eventos */}
      <section id="servicios" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Nuestros Servicios</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Especializados en crear momentos únicos para cada ocasión especial
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="group hover:shadow-lg transition-all duration-300 border-border/50">
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                  <Heart className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="text-xl">Bodas</CardTitle>
                <CardDescription>Ceremonias elegantes y recepciones memorables</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>• Planificación completa</li>
                  <li>• Decoración personalizada</li>
                  <li>• Coordinación del día</li>
                  <li>• Fotografía y video</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 border-border/50">
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-secondary/20 transition-colors">
                  <Sparkles className="w-8 h-8 text-secondary" />
                </div>
                <CardTitle className="text-xl">Cumpleaños</CardTitle>
                <CardDescription>Celebraciones divertidas para todas las edades</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>• Temáticas personalizadas</li>
                  <li>• Entretenimiento</li>
                  <li>• Catering especializado</li>
                  <li>• Animación infantil</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 border-border/50">
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-accent/20 transition-colors">
                  <Calendar className="w-8 h-8 text-accent" />
                </div>
                <CardTitle className="text-xl">Aniversarios</CardTitle>
                <CardDescription>Celebraciones íntimas y significativas</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>• Ambientación romántica</li>
                  <li>• Cenas especiales</li>
                  <li>• Música en vivo</li>
                  <li>• Regalos sorpresa</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 border-border/50">
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                  <Building2 className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="text-xl">Corporativos</CardTitle>
                <CardDescription>Eventos empresariales profesionales</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>• Conferencias</li>
                  <li>• Team building</li>
                  <li>• Lanzamientos</li>
                  <li>• Integraciones</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonios */}
      <section id="testimonios" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Lo Que Dicen Nuestros Clientes</h2>
            <p className="text-lg text-muted-foreground">Experiencias reales de eventos inolvidables</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-border/50">
              <CardHeader>
                <div className="flex items-center space-x-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                  ))}
                </div>
                <CardTitle className="text-lg">María González</CardTitle>
                <CardDescription>Boda en Lima</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  "Superaron todas nuestras expectativas. Cada detalle fue perfecto y el equipo fue increíblemente
                  profesional. ¡Nuestra boda fue un sueño hecho realidad!"
                </p>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardHeader>
                <div className="flex items-center space-x-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                  ))}
                </div>
                <CardTitle className="text-lg">Carlos Mendoza</CardTitle>
                <CardDescription>Evento Corporativo</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  "Organizaron nuestro evento anual de empresa de manera impecable. La logística fue perfecta y todos
                  nuestros invitados quedaron encantados."
                </p>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardHeader>
                <div className="flex items-center space-x-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                  ))}
                </div>
                <CardTitle className="text-lg">Ana Rodríguez</CardTitle>
                <CardDescription>Cumpleaños 15 años</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  "La fiesta de 15 años de mi hija fue mágica. Cada detalle estuvo cuidado y el resultado superó
                  nuestros sueños. ¡Totalmente recomendados!"
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Información de Contacto */}
      <section id="contacto" className="py-20 bg-card/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">¿Listo para Tu Evento Perfecto?</h2>
            <p className="text-lg text-muted-foreground">Contáctanos y comencemos a planificar juntos</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">Teléfono</h3>
                  <p className="text-muted-foreground">+51 999 888 777</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center">
                  <Mail className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">Email</h3>
                  <p className="text-muted-foreground">info@eventosperu.com</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">Ubicación</h3>
                  <p className="text-muted-foreground">Lima, Perú</p>
                </div>
              </div>
            </div>

            <div className="bg-card rounded-lg p-6 border border-border/50">
              <h3 className="text-xl font-semibold text-foreground mb-4">Solicita una Cotización</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Tipo de Evento</label>
                  <select className="w-full p-3 border border-border rounded-lg bg-background text-foreground">
                    <option>Selecciona un tipo</option>
                    <option>Boda</option>
                    <option>Cumpleaños</option>
                    <option>Aniversario</option>
                    <option>Evento Corporativo</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Número de Invitados</label>
                  <input
                    type="number"
                    placeholder="Ej: 100"
                    className="w-full p-3 border border-border rounded-lg bg-background text-foreground"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Fecha Deseada</label>
                  <input
                    type="date"
                    className="w-full p-3 border border-border rounded-lg bg-background text-foreground"
                  />
                </div>
                <Link href="/solicitar-evento">
                  <Button className="w-full">
                    <Users className="w-4 h-4 mr-2" />
                    Solicitar Cotización
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="text-xl font-bold">EVENTOS PERU</span>
              </div>
              <p className="text-background/70 text-sm">
                Creando momentos inolvidables desde 2015. Tu evento perfecto es nuestra pasión.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Servicios</h4>
              <ul className="space-y-2 text-sm text-background/70">
                <li>Bodas</li>
                <li>Cumpleaños</li>
                <li>Aniversarios</li>
                <li>Eventos Corporativos</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Empresa</h4>
              <ul className="space-y-2 text-sm text-background/70">
                <li>Sobre Nosotros</li>
                <li>Nuestro Equipo</li>
                <li>Testimonios</li>
                <li>Galería</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Contacto</h4>
              <ul className="space-y-2 text-sm text-background/70">
                <li>+51 999 888 777</li>
                <li>info@eventosperu.com</li>
                <li>Lima, Perú</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-background/20 mt-8 pt-8 text-center">
            <p className="text-background/70 text-sm">© 2024 EVENTOS PERU. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
