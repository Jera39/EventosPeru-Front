# 🚨 RESUMEN DEL PROBLEMA Y SOLUCIONES

## El Problema

Cuando intentas **solicitar un evento**, aparece el error:
> "No se ha identificado tu perfil de cliente"

## Causa Raíz

El flujo actual es:

1. ✅ **Login/Registro** → Usuario se guarda en `localStorage` con su ID
2. ❌ **Perfil de Cliente** → NO se crea automáticamente en el backend
3. ❌ **Solicitar Evento** → Falla porque no encuentra el perfil de cliente

**El problema:** El backend devuelve el usuario correctamente al login/registro:
```json
{
  "id": 6,
  "email": "admin@eventosperu1.com",
  "nombre": "Admin Sistema",
  "telefono": "999888777",
  "roles": ["ROLE_ADMIN"]
}
```

Pero **NO crea automáticamente** un registro en la tabla `clientes` con ese `usuarioId`.

## Lo que he Mejorado

### ✅ 1. Logs Detallados

Agregué logs en 3 lugares clave:

- **Login** (`app/login/page.tsx`): Verifica que el usuario se guardó
- **Registro** (`app/registro/page.tsx`): Intenta crear el perfil de cliente
- **Solicitar Evento** (`app/solicitar-evento/page.tsx`): Muestra por qué no encuentra el cliente

### ✅ 2. Manejo de Errores Mejorado

Ahora verás mensajes claros:
- "El usuario no tiene ID válido"
- "No se encontró tu perfil de cliente"
- "Asegúrate de tener un perfil de cliente creado"

### ✅ 3. Verificación de localStorage

Después de login/registro, el sistema verifica que el usuario se guardó correctamente.

## 🔧 Soluciones Inmediatas

### Opción 1: Crear Perfil con Postman (Recomendado)

1. **Inicia sesión** en la aplicación
2. **Abre la consola** del navegador (F12) y ejecuta:
   ```javascript
   const user = JSON.parse(localStorage.getItem('eventos_peru_user'))
   console.log('Mi ID de usuario:', user.id)
   ```
3. **Copia el ID** que aparece
4. **Abre Postman** y ejecuta:
   ```
   POST http://localhost:8080/api/clientes
   Content-Type: application/json
   
   {
     "nombre": "Tu Nombre",
     "email": "tu@email.com",
     "telefono": "987654321",
     "usuarioId": 6  // <-- Reemplaza con tu ID
   }
   ```

### Opción 2: Usar el Script de Diagnóstico

1. **Inicia sesión** en la aplicación
2. **Abre la consola** del navegador (F12)
3. **Carga el script**:
   ```javascript
   const script = document.createElement('script')
   script.src = '/setup-client-profile.js'
   document.head.appendChild(script)
   ```
4. **Ejecuta**:
   ```javascript
   await setupClientProfile()
   ```

### Opción 3: Registrarte de Nuevo

1. **Cierra sesión**
2. **Regístrate con un nuevo correo**
3. El sistema intentará crear el perfil automáticamente
4. **Revisa la consola** para ver si funcionó

## 🎯 Solución Definitiva (Backend)

El backend debería modificarse para que cuando se registre un usuario con `ROLE_CLIENTE`:

```java
// En el servicio de registro
@Transactional
public Usuario registrar(RegistroRequest request) {
    // 1. Crear usuario
    Usuario usuario = crearUsuario(request);
    
    // 2. Si el rol es CLIENTE, crear el perfil automáticamente
    if (request.getRol().equals("CLIENTE")) {
        Cliente cliente = new Cliente();
        cliente.setNombre(usuario.getNombre());
        cliente.setEmail(usuario.getEmail());
        cliente.setTelefono(usuario.getTelefono());
        cliente.setUsuarioId(usuario.getId());
        clienteRepository.save(cliente);
    }
    
    return usuario;
}
```

## 📋 Checklist de Verificación

Después de aplicar una solución, verifica:

- [ ] Puedes iniciar sesión sin errores
- [ ] La consola muestra "Usuario guardado en localStorage"
- [ ] Al ejecutar `localStorage.getItem('eventos_peru_user')` ves tu usuario con ID
- [ ] Al ir a `/solicitar-evento` no aparece el error
- [ ] Puedes llenar el formulario y crear un evento

## 🔍 Para Debuggear

Ejecuta esto en la consola del navegador:

```javascript
// Ver usuario
const user = JSON.parse(localStorage.getItem('eventos_peru_user'))
console.log('👤 Usuario:', user)

// Buscar cliente
fetch(`http://localhost:8080/api/clientes/usuario/${user.id}`)
  .then(r => r.json())
  .then(data => {
    if (data.success) {
      console.log('✅ Cliente encontrado:', data.data)
    } else {
      console.log('❌ Cliente NO existe. Usa Postman para crearlo.')
    }
  })
```

## 📞 Necesitas Ayuda?

Si el problema persiste:

1. Ejecuta el debug de arriba
2. Copia los logs de la consola
3. Revisa la respuesta del backend
4. Comparte los errores para diagnóstico adicional

---

**TL;DR**: El usuario se guarda correctamente, pero falta crear el perfil de cliente. Usa Postman para crearlo manualmente o modifica el backend para que lo haga automáticamente.
