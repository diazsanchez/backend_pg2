import { IsString, IsOptional, IsEnum, IsInt } from 'class-validator';
import { EstadoTicket, PrioridadTicket } from '../../common/enums';

export class CrearTicketDto {
  @IsString()
  titulo: string;

  @IsString()
  @IsOptional()
  descripcion?: string;

  @IsEnum(PrioridadTicket)
  @IsOptional()
  prioridad?: PrioridadTicket;

  @IsEnum(EstadoTicket)
  @IsOptional()
  estado?: EstadoTicket;

  @IsInt()
  id_usuario_creador: number;

  @IsInt()
  @IsOptional()
  id_usuario_asignado?: number;

  @IsInt()
  @IsOptional()
  id_departamento?: number;

  @IsInt()
  @IsOptional()
  id_categoria?: number;
}