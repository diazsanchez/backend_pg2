import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Departamento } from './entities/departamento.entity';
import { CrearDepartamentoDto } from './dto/crear-departamento.dto';
import { ActualizarDepartamentoDto } from './dto/actualizar-departamento.dto';

@Injectable()
export class DepartamentosService {
  constructor(
    @InjectRepository(Departamento)
    private readonly departamentoRepository: Repository<Departamento>,
  ) {}

  async crear(crearDepartamentoDto: CrearDepartamentoDto): Promise<Departamento> {
    const departamento = this.departamentoRepository.create(crearDepartamentoDto);
    return await this.departamentoRepository.save(departamento);
  }

  async obtenerTodos(): Promise<Departamento[]> {
    return this.departamentoRepository.find();
  }

  async obtenerUno(id: number): Promise<Departamento> {
    const departamento = await this.departamentoRepository.findOneBy({ id });
    if (!departamento) {
      throw new NotFoundException(`Departamento con ID ${id} no encontrado`);
    }
    return departamento;
  }

  async actualizar(id: number, actualizarDepartamentoDto: ActualizarDepartamentoDto): Promise<Departamento> {
    const departamento = await this.departamentoRepository.findOneBy({ id });
    if (!departamento) {
      throw new NotFoundException(`Departamento con ID ${id} no encontrado`);
    }

    await this.departamentoRepository.update(id, actualizarDepartamentoDto);
    return this.departamentoRepository.findOneBy({ id });
  }

  async eliminar(id: number): Promise<void> {
    const result = await this.departamentoRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Departamento con ID ${id} no encontrado`);
    }
  }
}