import { Column, Entity, PrimaryGeneratedColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Departamento } from '../../departamentos/entities/departamento.entity';

@Entity('categorias')
export class Categoria {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('text', {
    nullable: false,
  })
  nombre: string;

  @Column('text', {
    nullable: true,
  })
  descripcion: string;

  @Column()
  id_departamento: number;

  @ManyToOne(() => Departamento, departamento => departamento.id)
  @JoinColumn({ name: 'id_departamento' })
  departamento: Departamento;
}