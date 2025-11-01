import { Column, Entity, PrimaryGeneratedColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Ticket } from '../../tickets/entities/ticket.entity';
import { Usuario } from '../../usuarios/entities/usuario.entity';

@Entity('tickets_asignaciones')
export class TicketAsignacion {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  id_ticket: number;

  @Column()
  id_usuario_asignado: number;

  @Column()
  id_usuario_asignador: number;

  @Column('text', {
    nullable: true,
  })
  razon: string;

  @Column('timestamptz', {
    default: () => 'now()',
    nullable: false,
  })
  desde: Date;

  @Column('timestamptz', {
    nullable: true,
  })
  hasta: Date;

  @ManyToOne(() => Ticket, ticket => ticket.id)
  @JoinColumn({ name: 'id_ticket' })
  ticket: Ticket;

  @ManyToOne(() => Usuario, usuario => usuario.id)
  @JoinColumn({ name: 'id_usuario_asignado' })
  usuario_asignado: Usuario;

  @ManyToOne(() => Usuario, usuario => usuario.id)
  @JoinColumn({ name: 'id_usuario_asignador' })
  usuario_asignador: Usuario;
}