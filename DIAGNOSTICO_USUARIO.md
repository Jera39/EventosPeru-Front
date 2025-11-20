# 🔍 Diagnóstico: "No se ha identificado tu perfil de cliente"

## Problema Identificado

El error ocurre cuando intentas solicitar un evento porque **no se encuentra el perfil de Cliente asociado a tu usuario**.

## Flujo Correcto

1. **Registro/Login** → Se guarda el usuario en `localStorage`
2. **Crear perfil de Cliente** → Se crea un registro en la tabla `clientes` con `usuarioId`
3. **Solicitar evento** → Se busca el cliente por `usuarioId` y se usa su ID

## Pasos para Diagnosticar

### 1. Verificar Usuario en localStorage

Abre la consola del navegador (F12) y ejecuta:

```javascript
// Ver el usuario guardado
console.log(localStorage.getItem('eventos_peru_user'))

// Parsearlo
const user = JSON.parse(localStorage.getItem('eventos_peru_user'))
console.log('Usuario:', user)
console.log('ID:', user.id)
console.log('Roles:', user.roles)
```

**Resultado esperado:**
```json
{
  "id": 6,
  "email": "admin@eventosperu1.com",
  "nombre": "Admin Sistema",
  "telefono": "999888777",
  "roles": ["ROLE_ADMIN"]
}
```

### 2. Verificar si existe el Cliente en el Backend

Usa Postman o la consola para verificar:

```bash
GET http://localhost:8080/api/clientes/usuario/{usuarioId}
```

Reemplaza `{usuarioId}` con el ID que obtuviste en el paso 1.

**Caso 1: Cliente existe** ✅
```json
{
  "success": true,
  "data": {
    "id": 1,
    "nombre": "Admin Sistema",
    "email": "admin@eventosperu1.com",
    "telefono": "999888777",
    "usuarioId": 6
  }
}
```

**Caso 2: Cliente NO existe** ❌
```json
{
  "success": false,
  "message": "Cliente no encontrado"
}
```

## Soluciones

### Solución 1: Crear el perfil de Cliente manualmente

Si el cliente no existe, créalo con Postman:

```
POST http://localhost:8080/api/clientes
Content-Type: application/json

{
  "nombre": "Tu Nombre",
  "email": "tu@email.com",
  "telefono": "987654321",
  "usuarioId": 6  // <-- Usa el ID de tu usuario
}
```

### Solución 2: Registrarse nuevamente

1. **Cierra sesión** (localStorage se limpia)
2. **Abre la consola del navegador** (F12)
3. **Regístrate de nuevo** 
4. **Observa los logs** en la consola:
   - ✅ Usuario registrado
   - ✅ Usuario guardado en localStorage
   - ✅ Cliente creado exitosamente

### Solución 3: Crear endpoint de perfil

Si el frontend no puede crear el perfil automáticamente, el backend debería:

1. Crear el perfil de Cliente automáticamente al registrar un usuario con `ROLE_CLIENTE`
2. O proporcionar un endpoint para que el usuario complete su perfil

## Logs Añadidos

He agregado logs detallados en:

### Login (`app/login/page.tsx`)
- Usuario recibido del backend
- Usuario guardado en localStorage
- Usuario verificado desde localStorage

### Registro (`app/registro/page.tsx`)
- Usuario registrado
- ID del usuario
- Usuario guardado en localStorage
- Intento de crear Cliente
- Respuesta del servidor

### Solicitar Evento (`app/solicitar-evento/page.tsx`)
- Usuario actual obtenido
- Validación de ID
- Búsqueda de cliente
- Respuesta del servidor

## Verificación Rápida

Ejecuta esto en la consola del navegador después de iniciar sesión:

```javascript
// 1. Ver usuario
const user = JSON.parse(localStorage.getItem('eventos_peru_user'))
console.log('Usuario ID:', user.id)

// 2. Verificar cliente (ejecuta esto en la consola de Network)
fetch(`http://localhost:8080/api/clientes/usuario/${user.id}`)
  .then(r => r.json())
  .then(data => console.log('Cliente:', data))
  .catch(err => console.error('Error:', err))
```

## ¿Qué he arreglado?

1. ✅ **Logs mejorados** para identificar dónde falla el proceso
2. ✅ **Validación del ID** antes de buscar el cliente
3. ✅ **Mensajes de error** más claros
4. ✅ **Verificación del localStorage** después de guardar

## Próximos pasos

1. Inicia sesión o regístrate
2. Abre la consola (F12)
3. Revisa los logs
4. Copia los mensajes y compártelos para diagnóstico adicional

---

**Nota**: El problema está en que el backend **no devuelve el perfil de Cliente** cuando creas un usuario con `ROLE_CLIENTE`. Necesitas crear manualmente el perfil o modificar el backend para que lo haga automáticamente.
