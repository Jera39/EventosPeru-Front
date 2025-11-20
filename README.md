# 🎉 Eventos Perú - Sistema de Gestión de Eventos

Aplicación web frontend para gestión de eventos desarrollada con Next.js 14, TypeScript y Tailwind CSS, integrada con API REST de Spring Boot.

## 🚀 Características Implementadas

### ✅ Autenticación y Usuarios
- **Registro de clientes** con validación completa
- **Login** con almacenamiento en localStorage
- **Protección de rutas** para usuarios autenticados
- **Cierre de sesión** con limpieza de datos

### ✅ Gestión de Eventos (Cliente)
- **Dashboard personalizado** con estadísticas en tiempo real
- **Solicitud de eventos** con formulario completo y planificación
- **Visualización de eventos** activos, finalizados y pendientes
- **Calendario** de próximos eventos
- **Historial** de eventos pasados

### ✅ Proveedores/Encargados
- **Listado de encargados disponibles** en página de servicios
- **Visualización de calificaciones** y experiencia
- **Filtrado por especialidad** y disponibilidad

### ✅ Interfaz de Usuario
- **Diseño responsivo** con Tailwind CSS
- **Componentes de Shadcn/UI** para consistencia visual
- **Notificaciones toast** con Sonner
- **Animaciones y transiciones** suaves
- **Modo oscuro/claro** según preferencias del sistema

## 📦 Tecnologías Utilizadas

- **Next.js 14** - Framework React con App Router
- **TypeScript** - Tipado estático
- **Tailwind CSS** - Estilos utilitarios
- **Shadcn/UI** - Componentes UI
- **Axios** - Cliente HTTP
- **Sonner** - Sistema de notificaciones
- **Lucide React** - Iconos

## 🛠️ Instalación y Configuración

### 1. Instalar Dependencias

```bash
pnpm install
```

### 2. Configurar Variables de Entorno

El archivo `.env.local` ya está configurado con:

```env
NEXT_PUBLIC_API_URL=http://localhost:8080
```

**Importante:** Asegúrate de que tu API de Spring Boot esté corriendo en `http://localhost:8080`

### 3. Ejecutar el Proyecto

```bash
pnpm dev
```

La aplicación estará disponible en `http://localhost:3000`

### 4. Construir para Producción

```bash
pnpm build
pnpm start
```

## 📁 Estructura del Proyecto

```
eventos-peru/
├── app/                      # Páginas y rutas de Next.js
│   ├── dashboard/           # Panel del cliente
│   ├── login/               # Inicio de sesión
│   ├── registro/            # Registro de usuarios
│   ├── servicios/           # Catálogo de servicios
│   └── solicitar-evento/    # Formulario de solicitud
├── components/              # Componentes reutilizables
│   ├── ui/                  # Componentes de Shadcn/UI
│   └── protected-route.tsx  # HOC para protección de rutas
├── lib/                     # Librerías y utilidades
│   ├── api/                 # Servicios de API
│   │   ├── axios.config.ts
│   │   ├── auth.service.ts
│   │   ├── clientes.service.ts
│   │   ├── encargados.service.ts
│   │   ├── eventos.service.ts
│   │   ├── seguimientos.service.ts
│   │   └── comentarios.service.ts
│   └── types/               # Tipos TypeScript
│       └── api.types.ts
└── .env.local               # Variables de entorno
```

## 🔐 Flujo de Autenticación

1. **Registro:** Usuario completa formulario → API crea usuario con rol CLIENTE → Sesión guardada en localStorage → Redirección al dashboard

2. **Login:** Usuario ingresa credenciales → API valida → Datos guardados en localStorage → Redirección al dashboard

3. **Protección:** Componente `ProtectedRoute` verifica autenticación → Si no autenticado → Redirección a login

4. **Logout:** Usuario cierra sesión → localStorage limpiado → Redirección a home

## 📝 Uso de la Aplicación

### Como Cliente:

1. **Registro:**
   - Ir a `/registro`
   - Completar datos personales
   - Sistema crea automáticamente el perfil de cliente

2. **Solicitar Evento:**
   - Ir a `/solicitar-evento` (requiere login)
   - Completar formulario con detalles del evento
   - Sistema crea evento con estado "PENDIENTE"

3. **Dashboard:**
   - Ver todos los eventos solicitados
   - Estadísticas de eventos activos, en ejecución y finalizados
   - Calendario de próximos eventos

4. **Servicios:**
   - Ver catálogo completo de servicios
   - Consultar encargados disponibles con calificaciones
   - Solicitar cotización

## 🔗 Endpoints de API Consumidos

### Autenticación
- `POST /api/auth/registro` - Registro de usuarios
- `POST /api/auth/login` - Inicio de sesión

### Clientes
- `GET /api/clientes/usuario/{usuarioId}` - Obtener perfil por usuario
- `GET /api/clientes/{id}` - Obtener cliente por ID

### Eventos
- `POST /api/eventos` - Crear nuevo evento
- `GET /api/eventos/cliente/{clienteId}` - Obtener eventos del cliente
- `GET /api/eventos/{id}` - Obtener evento por ID
- `GET /api/eventos/estado/{estado}` - Filtrar por estado

### Encargados
- `GET /api/encargados/disponibles` - Listar encargados disponibles
- `GET /api/encargados/{id}/calificacion` - Obtener calificación

### Seguimientos
- `GET /api/seguimientos/evento/{eventoId}` - Obtener seguimientos de un evento

### Comentarios
- `POST /api/comentarios` - Crear comentario/calificación
- `GET /api/comentarios/cliente/{clienteId}` - Obtener comentarios del cliente

## 🎨 Características de UI/UX

- **Responsive Design:** Adaptado para móviles, tablets y desktop
- **Feedback Visual:** Loaders, toasts y mensajes de estado
- **Validación de Formularios:** Validación en tiempo real
- **Estados Vacíos:** Mensajes informativos cuando no hay datos
- **Iconografía Consistente:** Lucide Icons en toda la aplicación
- **Tipografía:** Geist Sans y Geist Mono

## 🚨 Manejo de Errores

- Validación de formularios antes de envío
- Mensajes de error descriptivos con toasts
- Fallbacks para datos no disponibles
- Logs en consola para debugging
- Redirección automática en caso de error de autenticación

## 📊 Estados de Eventos

- **PENDIENTE:** Evento solicitado, esperando asignación
- **EN_EJECUCION:** Evento confirmado y en proceso
- **FINALIZADO:** Evento completado exitosamente
- **CANCELADO:** Evento cancelado

## 🔧 Configuración Adicional

### Cambiar URL de la API

Edita `.env.local`:

```env
NEXT_PUBLIC_API_URL=https://tu-api.com
```

### Personalizar Colores

Edita `app/globals.css` para cambiar el tema.

## 📝 Notas Importantes

1. **Backend Requerido:** Esta aplicación requiere que el backend de Spring Boot esté corriendo
2. **CORS:** Asegúrate de que el backend tenga CORS configurado para aceptar peticiones desde `http://localhost:3000`
3. **Datos de Prueba:** Usa los datos de prueba de la guía POSTMAN para crear usuarios y encargados
4. **localStorage:** La sesión se guarda en localStorage, no es seguro para producción (considera JWT o cookies seguras)

## 🐛 Troubleshooting

### Error de conexión con la API
- Verifica que el backend esté corriendo en `http://localhost:8080`
- Revisa la configuración de CORS en el backend
- Verifica el archivo `.env.local`

### No se muestra el dashboard
- Asegúrate de haber iniciado sesión
- Verifica que el perfil de cliente exista en la base de datos
- Revisa la consola del navegador para errores

### Los encargados no aparecen
- Asegúrate de que existan encargados en la base de datos
- Verifica que tengan `disponible: true`
- Revisa el endpoint `/api/encargados/disponibles`

## 👥 Roles y Permisos

- **CLIENTE:** Puede solicitar eventos, ver su dashboard, calificar servicios
- **PROVEEDOR:** (No implementado en frontend - solo admin)
- **ADMIN:** (No implementado en frontend - panel separado)

## 🔄 Próximas Mejoras (Opcional)

- Sistema de mensajería en tiempo real
- Galería de fotos de eventos anteriores
- Sistema de pagos integrado
- Notificaciones push
- Chat en vivo con encargados
- Calendario interactivo con arrastrar y soltar
- Exportar eventos a PDF
- Panel de administración

## 📄 Licencia

Proyecto educacional - UTP

---

¿Necesitas ayuda? Revisa la [GUIA_POSTMAN.md](./GUIA_POSTMAN.md) para entender mejor los endpoints de la API.
