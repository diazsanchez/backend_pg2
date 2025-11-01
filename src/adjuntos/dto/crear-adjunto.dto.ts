import { IsString, IsInt, IsOptional } from 'class-validator';

export class CrearAdjuntoDto {
  @IsInt()
  @IsOptional()
  id_ticket?: number;

  @IsInt()
  @IsOptional()
  id_comentario?: number;

  @IsString()
  nombre_archivo: string;

  @IsString()
  @IsOptional()
  tipo_mime?: string;

  @IsInt()
  @IsOptional()
  tamano_bytes?: number;

  @IsString()
  url_almacenamiento: string;
}