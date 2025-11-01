import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('departamentos')
export class Departamento {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('text', {
    nullable: false,
    unique: true,
  })
  nombre: string;

  @Column('text', {
    nullable: true,
  })
  descripcion: string;
}