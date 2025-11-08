import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Comentario } from './entities/comentario.entity';
import { CrearComentarioDto } from './dto/crear-comentario.dto';
import { ActualizarComentarioDto } from './dto/actualizar-comentario.dto';

@Injectable()
export class ComentariosService {
  constructor(
    @InjectRepository(Comentario)
    private readonly comentarioRepository: Repository<Comentario>,
  ) {}

  async crear(crearComentarioDto: CrearComentarioDto): Promise<Comentario> {
    try {
      const comentario = this.comentarioRepository.create(crearComentarioDto);
      return await this.comentarioRepository.save(comentario);
    } catch (error) {
      // El filtro global se encargará de manejar el error
      throw error;
    }
  }

  async obtenerTodos(): Promise<Comentario[]> {
    return this.comentarioRepository.find({
      relations: ['ticket', 'usuario'],
      order: { fecha_creacion: 'DESC' },
    });
  }

  async obtenerUno(id: number): Promise<Comentario> {
    const comentario = await this.comentarioRepository.findOne({
      where: { id },
      relations: ['ticket', 'usuario'],
    });
    if (!comentario) {
      throw new NotFoundException(`Comentario con ID ${id} no encontrado`);
    }
    return comentario;
  }

  async obtenerPorTicket(idTicket: number): Promise<Comentario[]> {
    return this.comentarioRepository.find({
      where: { id_ticket: idTicket },
      relations: ['ticket', 'usuario'],
      order: { fecha_creacion: 'DESC' },
    });
  }

  async actualizar(id: number, actualizarComentarioDto: ActualizarComentarioDto): Promise<Comentario> {
    const comentario = await this.comentarioRepository.findOneBy({ id });
    if (!comentario) {
      throw new NotFoundException(`Comentario con ID ${id} no encontrado`);
    }

    await this.comentarioRepository.update(id, actualizarComentarioDto);
    return this.comentarioRepository.findOne({
      where: { id },
      relations: ['ticket', 'usuario'],
    });
  }

  async eliminar(id: number): Promise<void> {
    const result = await this.comentarioRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Comentario con ID ${id} no encontrado`);
    }
  }
}