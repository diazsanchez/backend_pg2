import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('etiquetas')
export class Etiqueta {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('citext', {
    nullable: false,
    unique: true,
  })
  nombre: string;

  @Column('text', {
    nullable: true,
  })
  color: string;
}