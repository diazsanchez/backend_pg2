import { IsString, IsOptional } from 'class-validator';

export class CrearEtiquetaDto {
  @IsString()
  nombre: string;

  @IsString()
  @IsOptional()
  color?: string;
}