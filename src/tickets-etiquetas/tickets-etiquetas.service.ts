import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TicketEtiqueta } from './entities/ticket-etiqueta.entity';
import { CrearTicketEtiquetaDto } from './dto/crear-ticket-etiqueta.dto';

@Injectable()
export class TicketsEtiquetasService {
  constructor(
    @InjectRepository(TicketEtiqueta)
    private readonly ticketEtiquetaRepository: Repository<TicketEtiqueta>,
  ) {}

  async crear(crearTicketEtiquetaDto: CrearTicketEtiquetaDto): Promise<TicketEtiqueta> {
    const ticketEtiqueta = this.ticketEtiquetaRepository.create(crearTicketEtiquetaDto);
    return await this.ticketEtiquetaRepository.save(ticketEtiqueta);
  }

  async obtenerTodos(): Promise<TicketEtiqueta[]> {
    return this.ticketEtiquetaRepository.find({
      relations: ['ticket', 'etiqueta'],
    });
  }

  async obtenerEtiquetasPorTicket(idTicket: number): Promise<TicketEtiqueta[]> {
    return this.ticketEtiquetaRepository.find({
      where: { id_ticket: idTicket },
      relations: ['ticket', 'etiqueta'],
    });
  }

  async eliminar(idTicket: number, idEtiqueta: number): Promise<void> {
    const result = await this.ticketEtiquetaRepository.delete({
      id_ticket: idTicket,
      id_etiqueta: idEtiqueta,
    });
    if (result.affected === 0) {
      throw new NotFoundException(`Etiqueta del ticket no encontrada`);
    }
  }
}