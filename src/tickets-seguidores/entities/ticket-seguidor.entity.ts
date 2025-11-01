import { Entity, PrimaryColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Ticket } from '../../tickets/entities/ticket.entity';
import { Usuario } from '../../usuarios/entities/usuario.entity';

@Entity('tickets_seguidores')
export class TicketSeguidor {
  @PrimaryColumn()
  id_ticket: number;

  @PrimaryColumn()
  id_usuario: number;

  @ManyToOne(() => Ticket, ticket => ticket.id)
  @JoinColumn({ name: 'id_ticket' })
  ticket: Ticket;

  @ManyToOne(() => Usuario, usuario => usuario.id)
  @JoinColumn({ name: 'id_usuario' })
  usuario: Usuario;
}