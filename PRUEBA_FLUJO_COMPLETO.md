# 🧪 Prueba del Flujo Completo de Registro y Login

## ⚠️ Importante: Limpia Todo Primero

Antes de probar, **limpia el localStorage**:

```javascript
// Ejecuta esto en la consola del navegador (F12)
localStorage.clear()
console.log("✅ localStorage limpiado")
```

## 📝 Flujo de Registro

### Paso 1: Registrarse

Ve a `/registro` y regístrate con:

```json
{
  "nombre": "Test Cliente",
  "email": "test@cliente.com",
  "password": "123456",
  "telefono": "987654321",
  "rol": "CLIENTE"
}
```

### Paso 2: Ver Logs en la Consola

Deberías ver esta secuencia de logs:

```
📝 Iniciando registro con: {nombre: "Test Cliente", email: "test@cliente.com", rol: "CLIENTE"}
📦 Respuesta del registro: {success: true, data: {...}}
✅ Usuario registrado con ID: 7
🔍 Roles del usuario: ["ROLE_CLIENTE"]
🔄 Creando perfil de cliente para usuario ID: 7
📤 Datos del cliente a crear: {nombre: "Test Cliente", email: "test@cliente.com", telefono: "987654321", usuarioId: 7}
📥 Respuesta al crear cliente: {success: true, data: {...}}
✅ Perfil de cliente creado con ID: 5
💾 Guardando usuario en localStorage con clienteId: 5
🔍 Usuario guardado verificado: {id: 7, clienteId: 5, ...}
```

### Paso 3: Verificar localStorage

Ejecuta en la consola:

```javascript
const user = JSON.parse(localStorage.getItem('eventos_peru_user'))
console.log('✅ Usuario ID:', user.id)
console.log('✅ Cliente ID:', user.clienteId)

// Debe mostrar:
// Usuario ID: 7
// Cliente ID: 5
```

## 🔐 Flujo de Login

### Paso 1: Cerrar Sesión

Cierra sesión y limpia (opcional):

```javascript
localStorage.clear()
```

### Paso 2: Iniciar Sesión

Ve a `/login` e inicia sesión con:

```json
{
  "email": "test@cliente.com",
  "password": "123456"
}
```

### Paso 3: Ver Logs

Deberías ver:

```
🔐 Iniciando login...
📦 Respuesta del login: {success: true, data: {...}}
✅ Login exitoso - Usuario ID: 7
🔍 Roles: ["ROLE_CLIENTE"]
🔍 Buscando perfil de cliente para usuario ID: 7
📥 Respuesta de búsqueda de cliente: {success: true, data: {...}}
✅ Perfil de cliente encontrado con ID: 5
💾 Guardando usuario en localStorage con clienteId: 5
🔍 Usuario guardado verificado: {id: 7, clienteId: 5, ...}
```

## 🎯 Solicitar Evento

### Paso 1: Ir a Solicitar Evento

Ve a `/solicitar-evento`

### Paso 2: Ver Logs

Deberías ver:

```
👤 Usuario actual obtenido: {id: 7, clienteId: 5, ...}
✅ Cliente ID obtenido del usuario: 5
```

### Paso 3: Llenar el Formulario

Completa todos los campos y envía. Deberías ver:

```
📤 Enviando evento al servidor: {nombre: "...", clienteId: 5, ...}
📥 Respuesta del servidor: {success: true, data: {...}}
✅ Evento solicitado exitosamente!
```

## 🐛 Si Algo Falla

### Problema: No se crea el cliente

**Logs esperados:**
```
❌ No se pudo crear el perfil de cliente: [mensaje de error]
```

**Solución:**
1. Verifica que el backend esté corriendo en `localhost:8080`
2. Usa Postman para crear el cliente manualmente:
   ```
   POST http://localhost:8080/api/clientes
   {
     "nombre": "Test Cliente",
     "email": "test@cliente.com",
     "telefono": "987654321",
     "usuarioId": 7  // <-- Usa tu usuario ID
   }
   ```

### Problema: clienteId no se guarda

**Verificar:**
```javascript
const user = JSON.parse(localStorage.getItem('eventos_peru_user'))
console.log('Usuario completo:', user)
```

Si `clienteId` es `undefined`, revisa la respuesta del backend. El backend podría estar devolviendo:
- `clienteId` (como dice la documentación)
- `id` (nombre estándar)

Ambos están cubiertos en el código.

### Problema: "No se ha identificado tu perfil de cliente"

**Diagnosticar:**
```javascript
const user = JSON.parse(localStorage.getItem('eventos_peru_user'))
console.log('¿Tiene clienteId?', user.clienteId)

if (!user.clienteId) {
  console.log('❌ Falta el clienteId. Intenta cerrar sesión y volver a iniciar sesión.')
}
```

**Solución rápida:**
1. Cierra sesión
2. Limpia localStorage: `localStorage.clear()`
3. Vuelve a iniciar sesión
4. El sistema debería buscar o crear el cliente automáticamente

## 📊 Verificación Final

Ejecuta este script completo en la consola:

```javascript
// Verificación completa
const user = JSON.parse(localStorage.getItem('eventos_peru_user'))

console.log('═══════════════════════════════════════')
console.log('📋 VERIFICACIÓN DE ESTADO')
console.log('═══════════════════════════════════════')
console.log('✅ Usuario ID:', user?.id || '❌ NO EXISTE')
console.log('✅ Cliente ID:', user?.clienteId || '❌ NO EXISTE')
console.log('✅ Email:', user?.email || '❌ NO EXISTE')
console.log('✅ Nombre:', user?.nombre || '❌ NO EXISTE')
console.log('✅ Roles:', user?.roles || '❌ NO EXISTE')
console.log('═══════════════════════════════════════')

if (user && user.id && user.clienteId) {
  console.log('🎉 TODO CORRECTO - Puedes solicitar eventos')
} else if (user && user.id && !user.clienteId) {
  console.log('⚠️ FALTA CLIENTE ID - Cierra sesión y vuelve a entrar')
} else {
  console.log('❌ NO HAY USUARIO - Debes iniciar sesión')
}
```

## 🎯 Resultado Esperado

Después de registrarte o iniciar sesión, deberías tener en localStorage:

```json
{
  "id": 7,
  "email": "test@cliente.com",
  "nombre": "Test Cliente",
  "telefono": "987654321",
  "roles": ["ROLE_CLIENTE"],
  "clienteId": 5,
  "mensaje": "..."
}
```

Con esto, podrás:
- ✅ Ver el dashboard
- ✅ Solicitar eventos
- ✅ Ver tus eventos
- ✅ Todo funcionando correctamente

---

**Nota:** Los logs con emojis (📦, ✅, ❌, etc.) te ayudarán a identificar exactamente en qué punto del flujo estás y si algo falla.
