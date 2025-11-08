# Manejo de Errores - API de Tickets

## Descripción General

La API ahora cuenta con un sistema avanzado de manejo de errores que proporciona mensajes claros y específicos en lugar del genérico "Internal Server Error 500".

## Estructura de Respuesta de Error

Todas las respuestas de error siguen este formato:

```json
{
  "statusCode": 400,
  "message": "Mensaje descriptivo del error",
  "timestamp": "2025-11-03T15:30:00.000Z",
  "path": "/tickets/usuarios",
  "details": {
    "error": "CODIGO_ERROR",
    "field": "nombre_campo",
    "value": "valor",
    "hint": "Sugerencia para resolver el error"
  }
}
```

## Tipos de Errores Manejados

### 1. Duplicado de Valores Únicos (Código 23505)

**Cuándo ocurre:** Intentas crear un registro con un valor que ya existe (email, nombre de usuario, etc.)

**Ejemplo de respuesta:**
```json
{
  "statusCode": 400,
  "message": "El correo_electronico 'ejemplo@example.com' ya existe en el sistema",
  "timestamp": "2025-11-03T15:30:00.000Z",
  "path": "/tickets/usuarios",
  "details": {
    "error": "DUPLICATE_ENTRY",
    "field": "correo_electronico",
    "value": "ejemplo@example.com"
  }
}
```

**Solución:** Usa un valor diferente para el campo indicado.

---

### 2. Referencia a ID Inexistente (Código 23503)

**Cuándo ocurre:** Intentas crear un registro referenciando un ID que no existe (usuario, ticket, categoría, etc.)

**Ejemplo de respuesta:**
```json
{
  "statusCode": 400,
  "message": "El id_categoria con valor '3' no existe. Por favor verifica que el ID sea válido.",
  "timestamp": "2025-11-03T15:30:00.000Z",
  "path": "/tickets/tickets",
  "details": {
    "error": "FOREIGN_KEY_VIOLATION",
    "field": "id_categoria",
    "value": "3",
    "hint": "Asegúrate de que el registro relacionado existe en la base de datos"
  }
}
```

**Solución:** 
1. Verifica que el ID exista haciendo un GET al recurso correspondiente
2. Usa un ID válido que exista en la base de datos

**Endpoints para verificar IDs:**
- Usuarios: `GET /tickets/usuarios`
- Categorías: `GET /tickets/categorias`
- Departamentos: `GET /tickets/departamentos`
- Tickets: `GET /tickets/tickets`
- Etiquetas: `GET /tickets/etiquetas`

---

### 3. Campo Obligatorio Faltante (Código 23502)

**Cuándo ocurre:** No envías un campo requerido o lo envías como null

**Ejemplo de respuesta:**
```json
{
  "statusCode": 400,
  "message": "El campo 'titulo' es obligatorio y no puede estar vacío",
  "timestamp": "2025-11-03T15:30:00.000Z",
  "path": "/tickets/tickets",
  "details": {
    "error": "NOT_NULL_VIOLATION",
    "field": "titulo"
  }
}
```

**Solución:** Asegúrate de enviar todos los campos obligatorios con valores válidos.

---

### 4. Tipo de Dato Inválido (Código 22P02)

**Cuándo ocurre:** Envías un tipo de dato incorrecto (texto donde se espera número, etc.)

**Ejemplo de respuesta:**
```json
{
  "statusCode": 400,
  "message": "Tipo de dato inválido en uno de los campos",
  "timestamp": "2025-11-03T15:30:00.000Z",
  "path": "/tickets/tickets",
  "details": {
    "error": "INVALID_DATA_TYPE",
    "hint": "Verifica que los tipos de datos sean correctos (números, textos, fechas, etc.)"
  }
}
```

**Solución:** Revisa que:
- Los IDs sean números enteros
- Los textos estén entre comillas
- Los booleanos sean true/false
- Las fechas tengan el formato correcto

---

### 5. Error de Validación de Datos

**Cuándo ocurre:** Los datos no cumplen con las reglas de validación (longitud mínima, formato de email, etc.)

**Ejemplo de respuesta:**
```json
{
  "statusCode": 400,
  "message": "Error de validación en los datos enviados",
  "errors": [
    {
      "field": "correo_electronico",
      "constraints": {
        "isEmail": "correo_electronico must be an email"
      },
      "value": "correo_invalido"
    },
    {
      "field": "contrasena_hash",
      "constraints": {
        "minLength": "contrasena_hash must be longer than or equal to 6 characters"
      },
      "value": "123"
    }
  ]
}
```

**Solución:** Corrige los campos según las restricciones indicadas.

---

### 6. Registro No Encontrado (404)

**Cuándo ocurre:** Intentas acceder a un registro que no existe

**Ejemplo de respuesta:**
```json
{
  "statusCode": 404,
  "message": "Ticket con ID 999 no encontrado",
  "timestamp": "2025-11-03T15:30:00.000Z",
  "path": "/tickets/tickets/999"
}
```

**Solución:** Verifica que el ID sea correcto y que el registro exista.

---

### 7. Error de Autenticación (401)

**Cuándo ocurre:** No envías token JWT o el token es inválido (cuando el guard está activo)

**Ejemplo de respuesta:**
```json
{
  "statusCode": 401,
  "message": "No autorizado. Token JWT inválido o expirado",
  "timestamp": "2025-11-03T15:30:00.000Z",
  "path": "/tickets/tickets"
}
```

**Solución:** 
1. Obtén un token válido haciendo login: `POST /tickets/usuarios/login`
2. Incluye el token en el header: `Authorization: Bearer <tu_token>`

---

## Ejemplos de Casos Comunes

### Ejemplo 1: Crear Ticket con Categoría Inexistente

**Request:**
```json
POST /tickets/tickets
{
  "titulo": "PC no enciende",
  "id_usuario_creador": 1,
  "id_categoria": 99
}
```

**Response:**
```json
{
  "statusCode": 400,
  "message": "El id_categoria con valor '99' no existe. Por favor verifica que el ID sea válido.",
  "timestamp": "2025-11-03T15:30:00.000Z",
  "path": "/tickets/tickets",
  "details": {
    "error": "FOREIGN_KEY_VIOLATION",
    "field": "id_categoria",
    "value": "99",
    "hint": "Asegúrate de que el registro relacionado existe en la base de datos"
  }
}
```

### Ejemplo 2: Crear Usuario con Email Duplicado

**Request:**
```json
POST /tickets/usuarios
{
  "nombre_usuario": "nuevo_usuario",
  "correo_electronico": "admin@example.com",
  "contrasena_hash": "Password123"
}
```

**Response:**
```json
{
  "statusCode": 400,
  "message": "El correo_electronico 'admin@example.com' ya existe en el sistema",
  "timestamp": "2025-11-03T15:30:00.000Z",
  "path": "/tickets/usuarios",
  "details": {
    "error": "DUPLICATE_ENTRY",
    "field": "correo_electronico",
    "value": "admin@example.com"
  }
}
```

---

## Códigos de Estado HTTP Utilizados

| Código | Significado | Cuándo se usa |
|--------|-------------|---------------|
| 200 | OK | Operación exitosa |
| 201 | Created | Recurso creado exitosamente |
| 400 | Bad Request | Error en los datos enviados |
| 401 | Unauthorized | Falta autenticación |
| 403 | Forbidden | No tienes permisos |
| 404 | Not Found | Registro no encontrado |
| 500 | Internal Server Error | Error inesperado del servidor |

---

## Consejos para Debugging

1. **Lee el campo `message`**: Contiene una descripción clara del problema
2. **Revisa `details.field`**: Te indica exactamente qué campo tiene el problema
3. **Usa `details.hint`**: Proporciona sugerencias para resolver el error
4. **Verifica el `path`**: Confirma que estás llamando al endpoint correcto
5. **Consulta los IDs válidos**: Usa los endpoints GET para ver qué registros existen

---

## Testing de Errores

Para probar el manejo de errores, puedes:

1. **Duplicar un registro**: Intenta crear un usuario con un email existente
2. **Usar ID inexistente**: Crea un ticket con `id_categoria: 9999`
3. **Omitir campos requeridos**: Envía un JSON sin campos obligatorios
4. **Enviar tipos incorrectos**: Envía texto donde se espera un número

---

## Cambios Implementados

✅ Filtro global de excepciones (`AllExceptionsFilter`)
✅ Manejo específico de errores de PostgreSQL
✅ Mensajes descriptivos y claros
✅ Información detallada sobre el campo y valor problemático
✅ Hints para resolución de problemas
✅ Mejor experiencia de debugging

---

**Nota:** En ambiente de desarrollo, algunos errores pueden incluir información adicional de stack trace. En producción, esta información se oculta por seguridad.
