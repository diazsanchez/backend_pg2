import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TicketAsignacion } from './entities/ticket-asignacion.entity';
import { CrearTicketAsignacionDto } from './dto/crear-ticket-asignacion.dto';

@Injectable()
export class TicketsAsignacionesService {
  constructor(
    @InjectRepository(TicketAsignacion)
    private readonly ticketAsignacionRepository: Repository<TicketAsignacion>,
  ) {}

  async crear(crearTicketAsignacionDto: CrearTicketAsignacionDto): Promise<TicketAsignacion> {
    // Primero cerrar la asignación activa actual si existe
    await this.cerrarAsignacionActiva(crearTicketAsignacionDto.id_ticket);

    const ticketAsignacion = this.ticketAsignacionRepository.create(crearTicketAsignacionDto);
    return await this.ticketAsignacionRepository.save(ticketAsignacion);
  }

  async obtenerTodos(): Promise<TicketAsignacion[]> {
    return this.ticketAsignacionRepository.find({
      relations: ['ticket', 'usuario_asignado', 'usuario_asignador'],
      order: { desde: 'DESC' },
    });
  }

  async obtenerAsignacionActiva(idTicket: number): Promise<TicketAsignacion> {
    return this.ticketAsignacionRepository.findOne({
      where: { id_ticket: idTicket, hasta: null },
      relations: ['ticket', 'usuario_asignado', 'usuario_asignador'],
    });
  }

  async obtenerHistorialPorTicket(idTicket: number): Promise<TicketAsignacion[]> {
    return this.ticketAsignacionRepository.find({
      where: { id_ticket: idTicket },
      relations: ['ticket', 'usuario_asignado', 'usuario_asignador'],
      order: { desde: 'DESC' },
    });
  }

  private async cerrarAsignacionActiva(idTicket: number): Promise<void> {
    await this.ticketAsignacionRepository.update(
      { id_ticket: idTicket, hasta: null },
      { hasta: new Date() }
    );
  }

  async eliminar(id: number): Promise<void> {
    const result = await this.ticketAsignacionRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Asignación con ID ${id} no encontrada`);
    }
  }
}