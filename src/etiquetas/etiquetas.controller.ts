import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { EtiquetasService } from './etiquetas.service';
import { CrearEtiquetaDto } from './dto/crear-etiqueta.dto';
import { ActualizarEtiquetaDto } from './dto/actualizar-etiqueta.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';

@Controller('etiquetas')
// @UseGuards(JwtAuthGuard) // Deshabilitado temporalmente para testing
export class EtiquetasController {
  constructor(private readonly etiquetasService: EtiquetasService) {}

  @Post()
  crear(@Body() crearEtiquetaDto: CrearEtiquetaDto) {
    return this.etiquetasService.crear(crearEtiquetaDto);
  }

  @Get()
  obtenerTodos() {
    return this.etiquetasService.obtenerTodos();
  }

  @Get(':id')
  obtenerUno(@Param('id') id: number) {
    return this.etiquetasService.obtenerUno(+id);
  }

  @Patch(':id')
  actualizar(@Param('id') id: number, @Body() actualizarEtiquetaDto: ActualizarEtiquetaDto) {
    return this.etiquetasService.actualizar(+id, actualizarEtiquetaDto);
  }

  @Delete(':id')
  async eliminar(@Param('id') id: number) {
    await this.etiquetasService.eliminar(+id);
    return { message: 'Registro eliminado exitosamente' };
  }
}