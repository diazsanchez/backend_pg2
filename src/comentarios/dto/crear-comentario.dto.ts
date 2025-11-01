import { IsString, IsInt, IsBoolean, IsOptional } from 'class-validator';

export class CrearComentarioDto {
  @IsInt()
  id_ticket: number;

  @IsInt()
  id_usuario: number;

  @IsString()
  contenido: string;

  @IsBoolean()
  @IsOptional()
  es_interno?: boolean;
}