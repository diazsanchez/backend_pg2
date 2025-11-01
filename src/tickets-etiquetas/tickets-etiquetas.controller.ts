import { Controller, Get, Post, Body, Param, Delete, UseGuards } from '@nestjs/common';
import { TicketsEtiquetasService } from './tickets-etiquetas.service';
import { CrearTicketEtiquetaDto } from './dto/crear-ticket-etiqueta.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';

@Controller('tickets-etiquetas')
@UseGuards(JwtAuthGuard)
export class TicketsEtiquetasController {
  constructor(private readonly ticketsEtiquetasService: TicketsEtiquetasService) {}

  @Post()
  crear(@Body() crearTicketEtiquetaDto: CrearTicketEtiquetaDto) {
    return this.ticketsEtiquetasService.crear(crearTicketEtiquetaDto);
  }

  @Get()
  obtenerTodos() {
    return this.ticketsEtiquetasService.obtenerTodos();
  }

  @Get('ticket/:idTicket')
  obtenerEtiquetasPorTicket(@Param('idTicket') idTicket: number) {
    return this.ticketsEtiquetasService.obtenerEtiquetasPorTicket(+idTicket);
  }

  @Delete(':idTicket/:idEtiqueta')
  async eliminar(@Param('idTicket') idTicket: number, @Param('idEtiqueta') idEtiqueta: number) {
    await this.ticketsEtiquetasService.eliminar(+idTicket, +idEtiqueta);
    return { message: 'Etiqueta del ticket eliminada exitosamente' };
  }
}