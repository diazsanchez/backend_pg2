import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Ticket } from './entities/ticket.entity';
import { CrearTicketDto } from './dto/crear-ticket.dto';
import { ActualizarTicketDto } from './dto/actualizar-ticket.dto';

@Injectable()
export class TicketsService {
  constructor(
    @InjectRepository(Ticket)
    private readonly ticketRepository: Repository<Ticket>,
  ) {}

  async crear(crearTicketDto: CrearTicketDto): Promise<Ticket> {
    try {
      const ticket = this.ticketRepository.create(crearTicketDto);
      return await this.ticketRepository.save(ticket);
    } catch (error) {
      // El filtro global se encargará de manejar el error
      throw error;
    }
  }

  async obtenerTodos(): Promise<Ticket[]> {
    return this.ticketRepository.find({
      relations: ['usuario_creador', 'usuario_asignado', 'departamento', 'categoria'],
    });
  }

  async obtenerUno(id: number): Promise<Ticket> {
    const ticket = await this.ticketRepository.findOne({
      where: { id },
      relations: ['usuario_creador', 'usuario_asignado', 'departamento', 'categoria'],
    });
    if (!ticket) {
      throw new NotFoundException(`Ticket con ID ${id} no encontrado`);
    }
    return ticket;
  }

  async actualizar(id: number, actualizarTicketDto: ActualizarTicketDto): Promise<Ticket> {
    const ticket = await this.ticketRepository.findOneBy({ id });
    if (!ticket) {
      throw new NotFoundException(`Ticket con ID ${id} no encontrado`);
    }

    await this.ticketRepository.update(id, actualizarTicketDto);
    return this.ticketRepository.findOne({
      where: { id },
      relations: ['usuario_creador', 'usuario_asignado', 'departamento', 'categoria'],
    });
  }

  async eliminar(id: number): Promise<void> {
    const result = await this.ticketRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Ticket con ID ${id} no encontrado`);
    }
  }
}