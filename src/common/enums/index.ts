export enum RolUsuario {
  ADMIN = 'admin',
  TECNICO = 'tecnico',
  AGENTE = 'agente',
  USUARIO = 'usuario'
}

export enum EstadoTicket {
  ABIERTO = 'abierto',
  EN_PROGRESO = 'en_progreso',
  EN_ESPERA = 'en_espera',
  RESUELTO = 'resuelto',
  CERRADO = 'cerrado',
  CANCELADO = 'cancelado'
}

export enum PrioridadTicket {
  BAJA = 'baja',
  MEDIA = 'media',
  ALTA = 'alta',
  CRITICA = 'critica'
}