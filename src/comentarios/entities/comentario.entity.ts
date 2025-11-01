import { Column, Entity, PrimaryGeneratedColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Ticket } from '../../tickets/entities/ticket.entity';
import { Usuario } from '../../usuarios/entities/usuario.entity';

@Entity('comentarios')
export class Comentario {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  id_ticket: number;

  @Column()
  id_usuario: number;

  @Column('text', {
    nullable: false,
  })
  contenido: string;

  @Column({
    nullable: false,
    default: false,
  })
  es_interno: boolean;

  @Column('timestamptz', {
    default: () => 'now()',
    nullable: false,
  })
  fecha_creacion: Date;

  @ManyToOne(() => Ticket, ticket => ticket.id)
  @JoinColumn({ name: 'id_ticket' })
  ticket: Ticket;

  @ManyToOne(() => Usuario, usuario => usuario.id)
  @JoinColumn({ name: 'id_usuario' })
  usuario: Usuario;
}