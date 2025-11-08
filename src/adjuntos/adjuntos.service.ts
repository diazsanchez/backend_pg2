import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Adjunto } from './entities/adjunto.entity';
import { CrearAdjuntoDto } from './dto/crear-adjunto.dto';

@Injectable()
export class AdjuntosService {
  constructor(
    @InjectRepository(Adjunto)
    private readonly adjuntoRepository: Repository<Adjunto>,
  ) {}

  async crear(crearAdjuntoDto: CrearAdjuntoDto): Promise<Adjunto> {
    try {
      const adjunto = this.adjuntoRepository.create(crearAdjuntoDto);
      return await this.adjuntoRepository.save(adjunto);
    } catch (error) {
      // El filtro global se encargará de manejar el error
      throw error;
    }
  }

  async obtenerTodos(): Promise<Adjunto[]> {
    return this.adjuntoRepository.find({
      relations: ['ticket', 'comentario'],
      order: { fecha_creacion: 'DESC' },
    });
  }

  async obtenerUno(id: number): Promise<Adjunto> {
    const adjunto = await this.adjuntoRepository.findOne({
      where: { id },
      relations: ['ticket', 'comentario'],
    });
    if (!adjunto) {
      throw new NotFoundException(`Adjunto con ID ${id} no encontrado`);
    }
    return adjunto;
  }

  async obtenerAdjuntosPorTicket(idTicket: number): Promise<Adjunto[]> {
    return this.adjuntoRepository.find({
      where: { id_ticket: idTicket },
      relations: ['ticket', 'comentario'],
      order: { fecha_creacion: 'DESC' },
    });
  }

  async obtenerAdjuntosPorComentario(idComentario: number): Promise<Adjunto[]> {
    return this.adjuntoRepository.find({
      where: { id_comentario: idComentario },
      relations: ['ticket', 'comentario'],
      order: { fecha_creacion: 'DESC' },
    });
  }

  async eliminar(id: number): Promise<void> {
    const result = await this.adjuntoRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Adjunto con ID ${id} no encontrado`);
    }
  }
}