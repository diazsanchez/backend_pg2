// usuarios/dto/recovery.dto.ts
import { IsNotEmpty, IsString, IsEmail } from 'class-validator';

export class RecoveryUsuarioDto {
  @IsString()
  @IsNotEmpty()
  nombre_usuario: string;

  @IsEmail()
  @IsNotEmpty()
  correo_electronico: string;
}
