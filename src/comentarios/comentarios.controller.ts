import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { ComentariosService } from './comentarios.service';
import { CrearComentarioDto } from './dto/crear-comentario.dto';
import { ActualizarComentarioDto } from './dto/actualizar-comentario.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';

@Controller('comentarios')
@UseGuards(JwtAuthGuard)
export class ComentariosController {
  constructor(private readonly comentariosService: ComentariosService) {}

  @Post()
  crear(@Body() crearComentarioDto: CrearComentarioDto) {
    return this.comentariosService.crear(crearComentarioDto);
  }

  @Get()
  obtenerTodos() {
    return this.comentariosService.obtenerTodos();
  }

  @Get(':id')
  obtenerUno(@Param('id') id: number) {
    return this.comentariosService.obtenerUno(+id);
  }

  @Get('ticket/:idTicket')
  obtenerPorTicket(@Param('idTicket') idTicket: number) {
    return this.comentariosService.obtenerPorTicket(+idTicket);
  }

  @Patch(':id')
  actualizar(@Param('id') id: number, @Body() actualizarComentarioDto: ActualizarComentarioDto) {
    return this.comentariosService.actualizar(+id, actualizarComentarioDto);
  }

  @Delete(':id')
  async eliminar(@Param('id') id: number) {
    await this.comentariosService.eliminar(+id);
    return { message: 'Registro eliminado exitosamente' };
  }
}