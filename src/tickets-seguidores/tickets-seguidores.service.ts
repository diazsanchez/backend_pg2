import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TicketSeguidor } from './entities/ticket-seguidor.entity';
import { CrearTicketSeguidorDto } from './dto/crear-ticket-seguidor.dto';

@Injectable()
export class TicketsSeguidoresService {
  constructor(
    @InjectRepository(TicketSeguidor)
    private readonly ticketSeguidorRepository: Repository<TicketSeguidor>,
  ) {}

  async crear(crearTicketSeguidorDto: CrearTicketSeguidorDto): Promise<TicketSeguidor> {
    const ticketSeguidor = this.ticketSeguidorRepository.create(crearTicketSeguidorDto);
    return await this.ticketSeguidorRepository.save(ticketSeguidor);
  }

  async obtenerTodos(): Promise<TicketSeguidor[]> {
    return this.ticketSeguidorRepository.find({
      relations: ['ticket', 'usuario'],
    });
  }

  async obtenerUno(idTicket: number, idUsuario: number): Promise<TicketSeguidor> {
    const ticketSeguidor = await this.ticketSeguidorRepository.findOne({
      where: { id_ticket: idTicket, id_usuario: idUsuario },
      relations: ['ticket', 'usuario'],
    });
    if (!ticketSeguidor) {
      throw new NotFoundException(`Seguidor no encontrado`);
    }
    return ticketSeguidor;
  }

  async obtenerSeguidoresPorTicket(idTicket: number): Promise<TicketSeguidor[]> {
    return this.ticketSeguidorRepository.find({
      where: { id_ticket: idTicket },
      relations: ['ticket', 'usuario'],
    });
  }

  async eliminar(idTicket: number, idUsuario: number): Promise<void> {
    const result = await this.ticketSeguidorRepository.delete({
      id_ticket: idTicket,
      id_usuario: idUsuario,
    });
    if (result.affected === 0) {
      throw new NotFoundException(`Seguidor no encontrado`);
    }
  }
}