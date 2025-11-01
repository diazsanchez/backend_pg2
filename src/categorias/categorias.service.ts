import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Categoria } from './entities/categoria.entity';
import { CrearCategoriaDto } from './dto/crear-categoria.dto';
import { ActualizarCategoriaDto } from './dto/actualizar-categoria.dto';

@Injectable()
export class CategoriasService {
  constructor(
    @InjectRepository(Categoria)
    private readonly categoriaRepository: Repository<Categoria>,
  ) {}

  async crear(crearCategoriaDto: CrearCategoriaDto): Promise<Categoria> {
    const categoria = this.categoriaRepository.create(crearCategoriaDto);
    return await this.categoriaRepository.save(categoria);
  }

  async obtenerTodos(): Promise<Categoria[]> {
    return this.categoriaRepository.find({ relations: ['departamento'] });
  }

  async obtenerUno(id: number): Promise<Categoria> {
    const categoria = await this.categoriaRepository.findOne({
      where: { id },
      relations: ['departamento'],
    });
    if (!categoria) {
      throw new NotFoundException(`Categoría con ID ${id} no encontrada`);
    }
    return categoria;
  }

  async actualizar(id: number, actualizarCategoriaDto: ActualizarCategoriaDto): Promise<Categoria> {
    const categoria = await this.categoriaRepository.findOneBy({ id });
    if (!categoria) {
      throw new NotFoundException(`Categoría con ID ${id} no encontrada`);
    }

    await this.categoriaRepository.update(id, actualizarCategoriaDto);
    return this.categoriaRepository.findOne({
      where: { id },
      relations: ['departamento'],
    });
  }

  async eliminar(id: number): Promise<void> {
    const result = await this.categoriaRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Categoría con ID ${id} no encontrada`);
    }
  }
}