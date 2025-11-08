import { Controller, Get, Post, Body, Patch, Param, Delete, NotFoundException } from '@nestjs/common';
import { UsuariosService } from './usuarios.service';
import { CrearUsuarioDto } from './dto/crear-usuario.dto';
import { ActualizarUsuarioDto } from './dto/actualizar-usuario.dto';
import { RecoveryUsuarioDto } from './dto/recovery.dto';
import { LoginUsuarioDto } from './dto/login.dto';

@Controller('usuarios')
export class UsuariosController {
  constructor(private readonly usuariosService: UsuariosService) {}

  // Ruta para crear un nuevo usuario
  @Post()
  crear(@Body() crearUsuarioDto: CrearUsuarioDto) {
    return this.usuariosService.crear(crearUsuarioDto);
  }

  // Obtener todos los usuarios
  @Get()
  obtenerTodos() {
    return this.usuariosService.obtenerTodos();
  }

  // Obtener un usuario específico por ID
  @Get(':id')
  obtenerUno(@Param('id') id: number) {
    return this.usuariosService.obtenerUno(+id);
  }

  // Actualizar un usuario por ID
  @Patch(':id')
  actualizar(@Param('id') id: number, @Body() actualizarUsuarioDto: ActualizarUsuarioDto) {
    return this.usuariosService.actualizar(+id, actualizarUsuarioDto);
  }

  // Eliminar un usuario por ID
  @Delete(':id')
  async eliminar(@Param('id') id: number) {
    await this.usuariosService.eliminar(+id);
    return { message: `Registro eliminado exitosamente` };
  }

  // Nueva ruta para la autenticación de usuarios
  @Post('login')
  async login(@Body() loginUsuarioDto: LoginUsuarioDto) {
    const { nombre_usuario, contrasena_hash } = loginUsuarioDto;

    const result = await this.usuariosService.autenticar(nombre_usuario, contrasena_hash);
    if (result.success) {
      return {
        success: true,
        message: 'Autenticación exitosa',
        usuario: result.usuario,
        access_token: result.access_token
      };
    } else {
      throw new NotFoundException('Credenciales incorrectas');
    }
  }


  @Post('recovery')
  async recovery(@Body() recoveryUsuarioDto: RecoveryUsuarioDto) {
    const { nombre_usuario, correo_electronico } = recoveryUsuarioDto;

    // Verificar si el usuario existe y el correo coincide
    const { esValida, id } = await this.usuariosService.verificarDatosRecuperacion(nombre_usuario, correo_electronico);

    if (esValida) {
      return { success: true, message: 'Datos verificados correctamente, puedes continuar con la recuperación.', id };
    } else {
      throw new NotFoundException('Los datos son incorrectos o el usuario no existe.');
    }
  }
}
