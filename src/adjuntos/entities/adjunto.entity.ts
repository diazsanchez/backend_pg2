import { Column, Entity, PrimaryGeneratedColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Ticket } from '../../tickets/entities/ticket.entity';
import { Comentario } from '../../comentarios/entities/comentario.entity';

@Entity('adjuntos')
export class Adjunto {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    nullable: true,
  })
  id_ticket: number;

  @Column({
    nullable: true,
  })
  id_comentario: number;

  @Column('text', {
    nullable: false,
  })
  nombre_archivo: string;

  @Column('text', {
    nullable: true,
  })
  tipo_mime: string;

  @Column('bigint', {
    nullable: true,
  })
  tamano_bytes: number;

  @Column('text', {
    nullable: false,
  })
  url_almacenamiento: string;

  @Column('timestamptz', {
    default: () => 'now()',
    nullable: false,
  })
  fecha_creacion: Date;

  @ManyToOne(() => Ticket, ticket => ticket.id)
  @JoinColumn({ name: 'id_ticket' })
  ticket: Ticket;

  @ManyToOne(() => Comentario, comentario => comentario.id)
  @JoinColumn({ name: 'id_comentario' })
  comentario: Comentario;
}