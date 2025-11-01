import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { DepartamentosService } from './departamentos.service';
import { CrearDepartamentoDto } from './dto/crear-departamento.dto';
import { ActualizarDepartamentoDto } from './dto/actualizar-departamento.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';

@Controller('departamentos')
@UseGuards(JwtAuthGuard)
export class DepartamentosController {
  constructor(private readonly departamentosService: DepartamentosService) {}

  @Post()
  crear(@Body() crearDepartamentoDto: CrearDepartamentoDto) {
    return this.departamentosService.crear(crearDepartamentoDto);
  }

  @Get()
  obtenerTodos() {
    return this.departamentosService.obtenerTodos();
  }

  @Get(':id')
  obtenerUno(@Param('id') id: number) {
    return this.departamentosService.obtenerUno(+id);
  }

  @Patch(':id')
  actualizar(@Param('id') id: number, @Body() actualizarDepartamentoDto: ActualizarDepartamentoDto) {
    return this.departamentosService.actualizar(+id, actualizarDepartamentoDto);
  }

  @Delete(':id')
  async eliminar(@Param('id') id: number) {
    await this.departamentosService.eliminar(+id);
    return { message: 'Registro eliminado exitosamente' };
  }
}