// Utilidad para crear perfil de cliente manualmente desde la consola del navegador

// Paso 1: Obtener el usuario actual
const getCurrentUser = () => {
  const userStr = localStorage.getItem('eventos_peru_user')
  if (!userStr) {
    console.error('❌ No hay usuario en localStorage')
    return null
  }
  
  try {
    const user = JSON.parse(userStr)
    console.log('✅ Usuario encontrado:', user)
    return user
  } catch (error) {
    console.error('❌ Error al parsear usuario:', error)
    return null
  }
}

// Paso 2: Verificar si existe el cliente
const checkCliente = async (usuarioId) => {
  try {
    const response = await fetch(`http://localhost:8080/api/clientes/usuario/${usuarioId}`)
    const data = await response.json()
    
    if (data.success && data.data) {
      console.log('✅ Cliente encontrado:', data.data)
      return data.data
    } else {
      console.log('❌ Cliente no encontrado')
      return null
    }
  } catch (error) {
    console.error('❌ Error al buscar cliente:', error)
    return null
  }
}

// Paso 3: Crear cliente
const createCliente = async (userData) => {
  try {
    const response = await fetch('http://localhost:8080/api/clientes', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        nombre: userData.nombre,
        email: userData.email,
        telefono: userData.telefono,
        usuarioId: userData.id
      })
    })
    
    const data = await response.json()
    
    if (data.success) {
      console.log('✅ Cliente creado exitosamente:', data.data)
      return data.data
    } else {
      console.error('❌ Error al crear cliente:', data.message)
      return null
    }
  } catch (error) {
    console.error('❌ Error en la petición:', error)
    return null
  }
}

// Función principal
const setupClientProfile = async () => {
  console.log('🔍 Iniciando verificación de perfil...')
  
  // 1. Obtener usuario
  const user = getCurrentUser()
  if (!user) {
    console.error('No se pudo obtener el usuario. Asegúrate de estar logueado.')
    return
  }
  
  // 2. Verificar si existe el cliente
  const existingCliente = await checkCliente(user.id)
  if (existingCliente) {
    console.log('✅ Tu perfil de cliente ya existe. No es necesario crear uno nuevo.')
    return existingCliente
  }
  
  // 3. Crear cliente si no existe
  console.log('🔄 Creando perfil de cliente...')
  const newCliente = await createCliente(user)
  
  if (newCliente) {
    console.log('✅ ¡Perfil creado! Ya puedes solicitar eventos.')
    return newCliente
  } else {
    console.error('❌ No se pudo crear el perfil. Contacta al administrador.')
    return null
  }
}

// Exportar la función principal
window.setupClientProfile = setupClientProfile

// Instrucciones
console.log(`
╔════════════════════════════════════════════════════════════╗
║  🔧 UTILIDAD DE DIAGNÓSTICO - EVENTOS PERÚ                ║
╚════════════════════════════════════════════════════════════╝

Para verificar y crear tu perfil de cliente, ejecuta:

  await setupClientProfile()

Esta función:
1. ✅ Verifica tu usuario en localStorage
2. ✅ Busca tu perfil de cliente en el backend
3. ✅ Crea el perfil si no existe

Después de ejecutarla, podrás solicitar eventos sin problemas.
`)
