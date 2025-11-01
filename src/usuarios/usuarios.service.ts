import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Usuario } from './entities/usuario.entity';
import { CrearUsuarioDto } from './dto/crear-usuario.dto';
import { ActualizarUsuarioDto } from './dto/actualizar-usuario.dto';
import { JwtAuthService } from '../common/services/jwt.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsuariosService {
  constructor(
    @InjectRepository(Usuario)
    private readonly usuarioRepository: Repository<Usuario>,
    private readonly jwtAuthService: JwtAuthService,
  ) {}

  // Crear un nuevo usuario
  async crear(crearUsuarioDto: CrearUsuarioDto) {
    // La encriptación se maneja automáticamente en el @BeforeInsert() de la entidad
    const usuario = this.usuarioRepository.create(crearUsuarioDto);
    return await this.usuarioRepository.save(usuario);
  }

  // Obtener todos los usuarios
  obtenerTodos() {
    return this.usuarioRepository.find();
  }

  // Obtener un usuario por ID
  obtenerUno(id: number) {
    return this.usuarioRepository.findOneBy({ id });
  }

  // **Actualización de un usuario con encriptación de contraseña**
  async actualizar(id: number, actualizarUsuarioDto: ActualizarUsuarioDto) {
    const usuario = await this.usuarioRepository.findOneBy({ id });

    if (!usuario) {
      throw new NotFoundException(`El usuario con ID ${id} no fue encontrado`);
    }

    // **Encriptar la contraseña si se proporciona en la actualización**
    if (actualizarUsuarioDto.contrasena_hash) {
      const salt = await bcrypt.genSalt();
      actualizarUsuarioDto.contrasena_hash = await bcrypt.hash(actualizarUsuarioDto.contrasena_hash, salt);
    }

    // **Actualizar los datos del usuario**
    await this.usuarioRepository.update(id, actualizarUsuarioDto);
    return this.usuarioRepository.findOneBy({ id });
  }

  // Eliminar un usuario
  eliminar(id: number) {
    return this.usuarioRepository.delete(id);
  }

  // Método para autenticar al usuario
  async autenticar(nombre_usuario: string, contrasena_hash: string): Promise<{
    success: boolean;
    token?: string;
    usuario?: {
      id: number;
      nombre_usuario: string;
      correo_electronico: string;
      rol: string;
      activo: boolean;
    };
  }> {
    const usuario = await this.usuarioRepository.findOneBy({ nombre_usuario });

    if (!usuario) {
      throw new NotFoundException(`El usuario con nombre ${nombre_usuario} no existe`);
    }

    // Verificar que el usuario esté activo
    if (!usuario.activo) {
      throw new NotFoundException('Usuario inactivo');
    }

    // Comparar la contraseña proporcionada con la almacenada
    const esMatch = await bcrypt.compare(contrasena_hash, usuario.contrasena_hash);

    if (esMatch) {
      // Crear payload para el JWT
      const payload = {
        sub: usuario.id,
        nombre_usuario: usuario.nombre_usuario,
        correo_electronico: usuario.correo_electronico,
        rol: usuario.rol,
      };

      // Generar token JWT
      const token = this.jwtAuthService.generateToken(payload);

      return {
        success: true,
        token,
        usuario: {
          id: usuario.id,
          nombre_usuario: usuario.nombre_usuario,
          correo_electronico: usuario.correo_electronico,
          rol: usuario.rol,
          activo: usuario.activo,
        }
      };
    }

    return { success: false };
  }

   // Verificar datos para la recuperación de contraseña (nombre de usuario y correo)
   async verificarDatosRecuperacion(nombre_usuario: string, correo_electronico: string): Promise<{ esValida: boolean, id?: number }> {
     const usuario = await this.usuarioRepository.findOneBy({ nombre_usuario });

     if (!usuario) {
       throw new NotFoundException(`El usuario con nombre ${nombre_usuario} no existe.`);
     }

     // **Verificar que el correo coincida**
     const esValida = usuario.correo_electronico === correo_electronico;

     if (esValida) {
       return { esValida: true, id: usuario.id };
     }

     return { esValida: false };
   }
}
