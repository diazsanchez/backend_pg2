import { Controller, Get, Post, Body, Param, Delete, UseGuards } from '@nestjs/common';
import { AdjuntosService } from './adjuntos.service';
import { CrearAdjuntoDto } from './dto/crear-adjunto.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';

@Controller('adjuntos')
@UseGuards(JwtAuthGuard)
export class AdjuntosController {
  constructor(private readonly adjuntosService: AdjuntosService) {}

  @Post()
  crear(@Body() crearAdjuntoDto: CrearAdjuntoDto) {
    return this.adjuntosService.crear(crearAdjuntoDto);
  }

  @Get()
  obtenerTodos() {
    return this.adjuntosService.obtenerTodos();
  }

  @Get(':id')
  obtenerUno(@Param('id') id: number) {
    return this.adjuntosService.obtenerUno(+id);
  }

  @Get('ticket/:idTicket')
  obtenerAdjuntosPorTicket(@Param('idTicket') idTicket: number) {
    return this.adjuntosService.obtenerAdjuntosPorTicket(+idTicket);
  }

  @Get('comentario/:idComentario')
  obtenerAdjuntosPorComentario(@Param('idComentario') idComentario: number) {
    return this.adjuntosService.obtenerAdjuntosPorComentario(+idComentario);
  }

  @Delete(':id')
  async eliminar(@Param('id') id: number) {
    await this.adjuntosService.eliminar(+id);
    return { message: 'Adjunto eliminado exitosamente' };
  }
}