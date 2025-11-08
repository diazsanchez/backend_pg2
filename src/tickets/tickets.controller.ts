import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { TicketsService } from './tickets.service';
import { CrearTicketDto } from './dto/crear-ticket.dto';
import { ActualizarTicketDto } from './dto/actualizar-ticket.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';

@Controller('tickets')
// @UseGuards(JwtAuthGuard) // Deshabilitado temporalmente para testing
export class TicketsController {
  constructor(private readonly ticketsService: TicketsService) {}

  @Post()
  crear(@Body() crearTicketDto: CrearTicketDto) {
    return this.ticketsService.crear(crearTicketDto);
  }

  @Get()
  obtenerTodos() {
    return this.ticketsService.obtenerTodos();
  }

  @Get(':id')
  obtenerUno(@Param('id') id: number) {
    return this.ticketsService.obtenerUno(+id);
  }

  @Patch(':id')
  actualizar(@Param('id') id: number, @Body() actualizarTicketDto: ActualizarTicketDto) {
    return this.ticketsService.actualizar(+id, actualizarTicketDto);
  }

  @Delete(':id')
  async eliminar(@Param('id') id: number) {
    await this.ticketsService.eliminar(+id);
    return { message: 'Registro eliminado exitosamente' };
  }
}