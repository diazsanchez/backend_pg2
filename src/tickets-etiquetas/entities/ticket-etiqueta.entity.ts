import { Entity, PrimaryColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Ticket } from '../../tickets/entities/ticket.entity';
import { Etiqueta } from '../../etiquetas/entities/etiqueta.entity';

@Entity('tickets_etiquetas')
export class TicketEtiqueta {
  @PrimaryColumn()
  id_ticket: number;

  @PrimaryColumn()
  id_etiqueta: number;

  @ManyToOne(() => Ticket, ticket => ticket.id)
  @JoinColumn({ name: 'id_ticket' })
  ticket: Ticket;

  @ManyToOne(() => Etiqueta, etiqueta => etiqueta.id)
  @JoinColumn({ name: 'id_etiqueta' })
  etiqueta: Etiqueta;
}