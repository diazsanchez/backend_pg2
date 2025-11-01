import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Etiqueta } from './entities/etiqueta.entity';
import { CrearEtiquetaDto } from './dto/crear-etiqueta.dto';
import { ActualizarEtiquetaDto } from './dto/actualizar-etiqueta.dto';

@Injectable()
export class EtiquetasService {
  constructor(
    @InjectRepository(Etiqueta)
    private readonly etiquetaRepository: Repository<Etiqueta>,
  ) {}

  async crear(crearEtiquetaDto: CrearEtiquetaDto): Promise<Etiqueta> {
    const etiqueta = this.etiquetaRepository.create(crearEtiquetaDto);
    return await this.etiquetaRepository.save(etiqueta);
  }

  async obtenerTodos(): Promise<Etiqueta[]> {
    return this.etiquetaRepository.find();
  }

  async obtenerUno(id: number): Promise<Etiqueta> {
    const etiqueta = await this.etiquetaRepository.findOneBy({ id });
    if (!etiqueta) {
      throw new NotFoundException(`Etiqueta con ID ${id} no encontrada`);
    }
    return etiqueta;
  }

  async actualizar(id: number, actualizarEtiquetaDto: ActualizarEtiquetaDto): Promise<Etiqueta> {
    const etiqueta = await this.etiquetaRepository.findOneBy({ id });
    if (!etiqueta) {
      throw new NotFoundException(`Etiqueta con ID ${id} no encontrada`);
    }

    await this.etiquetaRepository.update(id, actualizarEtiquetaDto);
    return this.etiquetaRepository.findOneBy({ id });
  }

  async eliminar(id: number): Promise<void> {
    const result = await this.etiquetaRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Etiqueta con ID ${id} no encontrada`);
    }
  }
}