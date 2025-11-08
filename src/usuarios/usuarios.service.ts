import { Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Usuario } from './entities/usuario.entity';
import { CrearUsuarioDto } from './dto/crear-usuario.dto';
import { ActualizarUsuarioDto } from './dto/actualizar-usuario.dto';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsuariosService {
  constructor(
    @InjectRepository(Usuario)
    private readonly usuarioRepository: Repository<Usuario>,
    private readonly jwtService: JwtService,
  ) {}

  // Crear un nuevo usuario
  async crear(crearUsuarioDto: CrearUsuarioDto) {
    try {
      // La encriptación se maneja automáticamente en el @BeforeInsert() de la entidad
      const usuario = this.usuarioRepository.create(crearUsuarioDto);
      return await this.usuarioRepository.save(usuario);
    } catch (error) {
      // El filtro global se encargará de manejar el error
      throw error;
    }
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
    message: string;
    usuario?: {
      id: number;
      nombre_usuario: string;
      correo_electronico: string;
      rol: string;
      activo: boolean;
    };
    access_token?: string;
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

    if (!esMatch) {
      throw new UnauthorizedException('Credenciales inválidas');
    }

    // Generar el JWT token
    const payload = { 
      sub: usuario.id,
      username: usuario.nombre_usuario,
      role: usuario.rol
    };
    
    const token = this.jwtService.sign(payload);

    return {
      success: true,
      message: 'Autenticación exitosa',
      usuario: {
        id: usuario.id,
        nombre_usuario: usuario.nombre_usuario,
        correo_electronico: usuario.correo_electronico,
        rol: usuario.rol,
        activo: usuario.activo,
      },
      access_token: token
    };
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
