import { IsEmail, IsNotEmpty, IsOptional, IsString, MinLength, IsEnum, IsBoolean } from 'class-validator';
import { RolUsuario } from '../entities/usuario.entity';

export class CrearUsuarioDto {

    @IsString()
    @IsNotEmpty()
    nombre_usuario: string;

    @IsEmail()
    @IsNotEmpty()
    correo_electronico: string;

    @IsString()
    @MinLength(6)
    @IsNotEmpty()
    contrasena_hash: string;

    @IsEnum(RolUsuario)
    @IsOptional()
    rol?: RolUsuario;

    @IsBoolean()
    @IsOptional()
    activo?: boolean;
}
