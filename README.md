# API de Tickets - Guía de Endpoints

Esta API está construida con NestJS y maneja un sistema de tickets. Todas las rutas están prefijadas con `/tickets`. La mayoría de los endpoints requieren autenticación JWT, excepto los de login y recuperación de usuarios.

## Autenticación

Para acceder a la mayoría de los endpoints, necesitas incluir el token JWT en el header: `Authorization: Bearer <token>`

### Login
- **URL**: `POST /tickets/usuarios/login`
- **JSON**:
  ```json
  {
    "nombre_usuario": "string",
    "contrasena_hash": "string"
  }
  ```
- **Respuesta esperada**:
  ```json
  {
    "success": true,
    "message": "Autenticación exitosa",
    "token": "jwt_token_here",
    "usuario": {
      "id": 1,
      "nombre_usuario": "string",
      "correo_electronico": "string",
      "rol": "admin|tecnico|agente|usuario",
      "activo": true,
      "fecha_creacion": "2023-01-01T00:00:00.000Z",
      "fecha_actualizacion": "2023-01-01T00:00:00.000Z"
    }
  }
  ```

### Recuperación de Usuario
- **URL**: `POST /tickets/usuarios/recovery`
- **JSON**:
  ```json
  {
    "nombre_usuario": "string",
    "correo_electronico": "string"
  }
  ```
- **Respuesta esperada**:
  ```json
  {
    "success": true,
    "message": "Datos verificados correctamente, puedes continuar con la recuperación.",
    "id": 1
  }
  ```

## Usuarios

### Crear Usuario
- **URL**: `POST /tickets/usuarios`
- **JSON**:
  ```json
  {
    "nombre_usuario": "string",
    "correo_electronico": "string",
    "contrasena_hash": "string",
    "rol": "admin|tecnico|agente|usuario",
    "activo": true
  }
  ```
- **Respuesta esperada**: Objeto usuario creado

### Obtener Todos los Usuarios
- **URL**: `GET /tickets/usuarios`
- **Respuesta esperada**: Array de usuarios

### Obtener Usuario por ID
- **URL**: `GET /tickets/usuarios/:id`
- **Respuesta esperada**: Objeto usuario

### Actualizar Usuario
- **URL**: `PATCH /tickets/usuarios/:id`
- **JSON**: Campos a actualizar (parcial)
- **Respuesta esperada**: Objeto usuario actualizado

### Eliminar Usuario
- **URL**: `DELETE /tickets/usuarios/:id`
- **Respuesta esperada**:
  ```json
  {
    "message": "Registro eliminado exitosamente"
  }
  ```

## Departamentos

### Crear Departamento
- **URL**: `POST /tickets/departamentos`
- **JSON**:
  ```json
  {
    "nombre": "string",
    "descripcion": "string"
  }
  ```
- **Respuesta esperada**: Objeto departamento creado

### Obtener Todos los Departamentos
- **URL**: `GET /tickets/departamentos`
- **Respuesta esperada**: Array de departamentos

### Obtener Departamento por ID
- **URL**: `GET /tickets/departamentos/:id`
- **Respuesta esperada**: Objeto departamento

### Actualizar Departamento
- **URL**: `PATCH /tickets/departamentos/:id`
- **JSON**: Campos a actualizar
- **Respuesta esperada**: Objeto departamento actualizado

### Eliminar Departamento
- **URL**: `DELETE /tickets/departamentos/:id`
- **Respuesta esperada**:
  ```json
  {
    "message": "Registro eliminado exitosamente"
  }
  ```

## Etiquetas

### Crear Etiqueta
- **URL**: `POST /tickets/etiquetas`
- **JSON**:
  ```json
  {
    "nombre": "string",
    "color": "string"
  }
  ```
- **Respuesta esperada**: Objeto etiqueta creado

### Obtener Todas las Etiquetas
- **URL**: `GET /tickets/etiquetas`
- **Respuesta esperada**: Array de etiquetas

### Obtener Etiqueta por ID
- **URL**: `GET /tickets/etiquetas/:id`
- **Respuesta esperada**: Objeto etiqueta

### Actualizar Etiqueta
- **URL**: `PATCH /tickets/etiquetas/:id`
- **JSON**: Campos a actualizar
- **Respuesta esperada**: Objeto etiqueta actualizado

### Eliminar Etiqueta
- **URL**: `DELETE /tickets/etiquetas/:id`
- **Respuesta esperada**:
  ```json
  {
    "message": "Registro eliminado exitosamente"
  }
  ```

## Categorías

### Crear Categoría
- **URL**: `POST /tickets/categorias`
- **JSON**:
  ```json
  {
    "nombre": "string",
    "descripcion": "string",
    "id_departamento": 1
  }
  ```
- **Respuesta esperada**: Objeto categoría creado

### Obtener Todas las Categorías
- **URL**: `GET /tickets/categorias`
- **Respuesta esperada**: Array de categorías

### Obtener Categoría por ID
- **URL**: `GET /tickets/categorias/:id`
- **Respuesta esperada**: Objeto categoría

### Actualizar Categoría
- **URL**: `PATCH /tickets/categorias/:id`
- **JSON**: Campos a actualizar
- **Respuesta esperada**: Objeto categoría actualizado

### Eliminar Categoría
- **URL**: `DELETE /tickets/categorias/:id`
- **Respuesta esperada**:
  ```json
  {
    "message": "Registro eliminado exitosamente"
  }
  ```

## Tickets

### Crear Ticket
- **URL**: `POST /tickets/tickets`
- **JSON**:
  ```json
  {
    "titulo": "string",
    "descripcion": "string",
    "prioridad": "baja|media|alta|critica",
    "estado": "abierto|en_progreso|en_espera|resuelto|cerrado|cancelado",
    "id_usuario_creador": 1,
    "id_usuario_asignado": 1,
    "id_departamento": 1,
    "id_categoria": 1
  }
  ```
- **Respuesta esperada**: Objeto ticket creado

### Obtener Todos los Tickets
- **URL**: `GET /tickets/tickets`
- **Respuesta esperada**: Array de tickets

### Obtener Ticket por ID
- **URL**: `GET /tickets/tickets/:id`
- **Respuesta esperada**: Objeto ticket

### Actualizar Ticket
- **URL**: `PATCH /tickets/tickets/:id`
- **JSON**: Campos a actualizar
- **Respuesta esperada**: Objeto ticket actualizado

### Eliminar Ticket
- **URL**: `DELETE /tickets/tickets/:id`
- **Respuesta esperada**:
  ```json
  {
    "message": "Registro eliminado exitosamente"
  }
  ```

## Comentarios

### Crear Comentario
- **URL**: `POST /tickets/comentarios`
- **JSON**:
  ```json
  {
    "id_ticket": 1,
    "id_usuario": 1,
    "contenido": "string",
    "es_interno": false
  }
  ```
- **Respuesta esperada**: Objeto comentario creado

### Obtener Todos los Comentarios
- **URL**: `GET /tickets/comentarios`
- **Respuesta esperada**: Array de comentarios

### Obtener Comentario por ID
- **URL**: `GET /tickets/comentarios/:id`
- **Respuesta esperada**: Objeto comentario

### Obtener Comentarios por Ticket
- **URL**: `GET /tickets/comentarios/ticket/:idTicket`
- **Respuesta esperada**: Array de comentarios del ticket

### Actualizar Comentario
- **URL**: `PATCH /tickets/comentarios/:id`
- **JSON**: Campos a actualizar
- **Respuesta esperada**: Objeto comentario actualizado

### Eliminar Comentario
- **URL**: `DELETE /tickets/comentarios/:id`
- **Respuesta esperada**:
  ```json
  {
    "message": "Registro eliminado exitosamente"
  }
  ```

## Adjuntos

### Crear Adjunto
- **URL**: `POST /tickets/adjuntos`
- **JSON**:
  ```json
  {
    "id_ticket": 1,
    "id_comentario": 1,
    "nombre_archivo": "string",
    "tipo_mime": "string",
    "tamano_bytes": 1024,
    "url_almacenamiento": "string"
  }
  ```
- **Respuesta esperada**: Objeto adjunto creado

### Obtener Todos los Adjuntos
- **URL**: `GET /tickets/adjuntos`
- **Respuesta esperada**: Array de adjuntos

### Obtener Adjunto por ID
- **URL**: `GET /tickets/adjuntos/:id`
- **Respuesta esperada**: Objeto adjunto

### Obtener Adjuntos por Ticket
- **URL**: `GET /tickets/adjuntos/ticket/:idTicket`
- **Respuesta esperada**: Array de adjuntos del ticket

### Obtener Adjuntos por Comentario
- **URL**: `GET /tickets/adjuntos/comentario/:idComentario`
- **Respuesta esperada**: Array de adjuntos del comentario

### Eliminar Adjunto
- **URL**: `DELETE /tickets/adjuntos/:id`
- **Respuesta esperada**:
  ```json
  {
    "message": "Adjunto eliminado exitosamente"
  }
  ```

## Asignaciones de Tickets

### Crear Asignación
- **URL**: `POST /tickets/tickets-asignaciones`
- **JSON**:
  ```json
  {
    "id_ticket": 1,
    "id_usuario_asignado": 1,
    "id_usuario_asignador": 1,
    "razon": "string"
  }
  ```
- **Respuesta esperada**: Objeto asignación creado

### Obtener Todas las Asignaciones
- **URL**: `GET /tickets/tickets-asignaciones`
- **Respuesta esperada**: Array de asignaciones

### Obtener Asignación Activa por Ticket
- **URL**: `GET /tickets/tickets-asignaciones/activa/:idTicket`
- **Respuesta esperada**: Objeto asignación activa

### Obtener Historial de Asignaciones por Ticket
- **URL**: `GET /tickets/tickets-asignaciones/historial/:idTicket`
- **Respuesta esperada**: Array de asignaciones históricas

### Eliminar Asignación
- **URL**: `DELETE /tickets/tickets-asignaciones/:id`
- **Respuesta esperada**:
  ```json
  {
    "message": "Asignación eliminada exitosamente"
  }
  ```

## Seguidores de Tickets

### Crear Seguidor
- **URL**: `POST /tickets/tickets-seguidores`
- **JSON**:
  ```json
  {
    "id_ticket": 1,
    "id_usuario": 1
  }
  ```
- **Respuesta esperada**: Objeto seguidor creado

### Obtener Todos los Seguidores
- **URL**: `GET /tickets/tickets-seguidores`
- **Respuesta esperada**: Array de seguidores

### Obtener Seguidores por Ticket
- **URL**: `GET /tickets/tickets-seguidores/ticket/:idTicket`
- **Respuesta esperada**: Array de seguidores del ticket

### Eliminar Seguidor
- **URL**: `DELETE /tickets/tickets-seguidores/:idTicket/:idUsuario`
- **Respuesta esperada**:
  ```json
  {
    "message": "Seguidor eliminado exitosamente"
  }
  ```

## Etiquetas de Tickets

### Crear Etiqueta de Ticket
- **URL**: `POST /tickets/tickets-etiquetas`
- **JSON**:
  ```json
  {
    "id_ticket": 1,
    "id_etiqueta": 1
  }
  ```
- **Respuesta esperada**: Objeto etiqueta de ticket creado

### Obtener Todas las Etiquetas de Tickets
- **URL**: `GET /tickets/tickets-etiquetas`
- **Respuesta esperada**: Array de etiquetas de tickets

### Obtener Etiquetas por Ticket
- **URL**: `GET /tickets/tickets-etiquetas/ticket/:idTicket`
- **Respuesta esperada**: Array de etiquetas del ticket

### Eliminar Etiqueta de Ticket
- **URL**: `DELETE /tickets/tickets-etiquetas/:idTicket/:idEtiqueta`
- **Respuesta esperada**:
  ```json
  {
    "message": "Etiqueta del ticket eliminada exitosamente"
  }
  ```

## Notas Generales

- Todos los endpoints requieren autenticación JWT excepto login y recovery.
- Las respuestas de error siguen el formato estándar de NestJS.
- Los IDs son números enteros.
- Las fechas están en formato ISO 8601.
- Los campos opcionales están marcados con `?` en los DTOs.