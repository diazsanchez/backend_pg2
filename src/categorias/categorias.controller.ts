import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { CategoriasService } from './categorias.service';
import { CrearCategoriaDto } from './dto/crear-categoria.dto';
import { ActualizarCategoriaDto } from './dto/actualizar-categoria.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';

@Controller('categorias')
@UseGuards(JwtAuthGuard)
export class CategoriasController {
  constructor(private readonly categoriasService: CategoriasService) {}

  @Post()
  crear(@Body() crearCategoriaDto: CrearCategoriaDto) {
    return this.categoriasService.crear(crearCategoriaDto);
  }

  @Get()
  obtenerTodos() {
    return this.categoriasService.obtenerTodos();
  }

  @Get(':id')
  obtenerUno(@Param('id') id: number) {
    return this.categoriasService.obtenerUno(+id);
  }

  @Patch(':id')
  actualizar(@Param('id') id: number, @Body() actualizarCategoriaDto: ActualizarCategoriaDto) {
    return this.categoriasService.actualizar(+id, actualizarCategoriaDto);
  }

  @Delete(':id')
  async eliminar(@Param('id') id: number) {
    await this.categoriasService.eliminar(+id);
    return { message: 'Registro eliminado exitosamente' };
  }
}