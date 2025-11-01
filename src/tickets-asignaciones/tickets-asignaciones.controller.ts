import { Controller, Get, Post, Body, Param, Delete, UseGuards } from '@nestjs/common';
import { TicketsAsignacionesService } from './tickets-asignaciones.service';
import { CrearTicketAsignacionDto } from './dto/crear-ticket-asignacion.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';

@Controller('tickets-asignaciones')
@UseGuards(JwtAuthGuard)
export class TicketsAsignacionesController {
  constructor(private readonly ticketsAsignacionesService: TicketsAsignacionesService) {}

  @Post()
  crear(@Body() crearTicketAsignacionDto: CrearTicketAsignacionDto) {
    return this.ticketsAsignacionesService.crear(crearTicketAsignacionDto);
  }

  @Get()
  obtenerTodos() {
    return this.ticketsAsignacionesService.obtenerTodos();
  }

  @Get('activa/:idTicket')
  obtenerAsignacionActiva(@Param('idTicket') idTicket: number) {
    return this.ticketsAsignacionesService.obtenerAsignacionActiva(+idTicket);
  }

  @Get('historial/:idTicket')
  obtenerHistorialPorTicket(@Param('idTicket') idTicket: number) {
    return this.ticketsAsignacionesService.obtenerHistorialPorTicket(+idTicket);
  }

  @Delete(':id')
  async eliminar(@Param('id') id: number) {
    await this.ticketsAsignacionesService.eliminar(+id);
    return { message: 'Asignación eliminada exitosamente' };
  }
}