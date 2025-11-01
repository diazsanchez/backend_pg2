import { IsString, IsOptional, IsInt } from 'class-validator';

export class CrearCategoriaDto {
  @IsString()
  nombre: string;

  @IsString()
  @IsOptional()
  descripcion?: string;

  @IsInt()
  id_departamento: number;
}