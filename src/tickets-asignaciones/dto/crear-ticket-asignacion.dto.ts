import { IsInt, IsString, IsOptional } from 'class-validator';

export class CrearTicketAsignacionDto {
  @IsInt()
  id_ticket: number;

  @IsInt()
  id_usuario_asignado: number;

  @IsInt()
  id_usuario_asignador: number;

  @IsString()
  @IsOptional()
  razon?: string;
}