import { IsString, IsOptional } from 'class-validator';

export class CrearDepartamentoDto {
  @IsString()
  nombre: string;

  @IsString()
  @IsOptional()
  descripcion?: string;
}