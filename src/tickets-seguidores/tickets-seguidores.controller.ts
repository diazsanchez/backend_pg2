import { Controller, Get, Post, Body, Param, Delete, UseGuards } from '@nestjs/common';
import { TicketsSeguidoresService } from './tickets-seguidores.service';
import { CrearTicketSeguidorDto } from './dto/crear-ticket-seguidor.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';

@Controller('tickets-seguidores')
@UseGuards(JwtAuthGuard)
export class TicketsSeguidoresController {
  constructor(private readonly ticketsSeguidoresService: TicketsSeguidoresService) {}

  @Post()
  crear(@Body() crearTicketSeguidorDto: CrearTicketSeguidorDto) {
    return this.ticketsSeguidoresService.crear(crearTicketSeguidorDto);
  }

  @Get()
  obtenerTodos() {
    return this.ticketsSeguidoresService.obtenerTodos();
  }

  @Get('ticket/:idTicket')
  obtenerSeguidoresPorTicket(@Param('idTicket') idTicket: number) {
    return this.ticketsSeguidoresService.obtenerSeguidoresPorTicket(+idTicket);
  }

  @Delete(':idTicket/:idUsuario')
  async eliminar(@Param('idTicket') idTicket: number, @Param('idUsuario') idUsuario: number) {
    await this.ticketsSeguidoresService.eliminar(+idTicket, +idUsuario);
    return { message: 'Seguidor eliminado exitosamente' };
  }
}