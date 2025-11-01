import { Column, Entity, PrimaryGeneratedColumn, ManyToOne, JoinColumn, Index } from 'typeorm';
import { Usuario } from '../../usuarios/entities/usuario.entity';
import { Departamento } from '../../departamentos/entities/departamento.entity';
import { Categoria } from '../../categorias/entities/categoria.entity';
import { EstadoTicket, PrioridadTicket } from '../../common/enums';

@Entity('tickets')
export class Ticket {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('text', {
    nullable: false,
  })
  titulo: string;

  @Column('text', {
    nullable: true,
  })
  descripcion: string;

  @Column({
    type: 'enum',
    enum: PrioridadTicket,
    default: PrioridadTicket.MEDIA,
    nullable: false,
  })
  prioridad: PrioridadTicket;

  @Column({
    type: 'enum',
    enum: EstadoTicket,
    default: EstadoTicket.ABIERTO,
    nullable: false,
  })
  estado: EstadoTicket;

  @Column('timestamptz', {
    default: () => 'now()',
    nullable: false,
  })
  fecha_creacion: Date;

  @Column('timestamptz', {
    default: () => 'now()',
    nullable: false,
  })
  fecha_actualizacion: Date;

  @Column('timestamptz', {
    nullable: true,
  })
  fecha_cierre: Date;

  @Column('timestamptz', {
    nullable: true,
  })
  fecha_vencimiento: Date;

  @Column()
  id_usuario_creador: number;

  @Column({
    nullable: true,
  })
  id_usuario_asignado: number;

  @Column({
    nullable: true,
  })
  id_departamento: number;

  @Column({
    nullable: true,
  })
  id_categoria: number;

  @ManyToOne(() => Usuario, usuario => usuario.id)
  @JoinColumn({ name: 'id_usuario_creador' })
  usuario_creador: Usuario;

  @ManyToOne(() => Usuario, usuario => usuario.id)
  @JoinColumn({ name: 'id_usuario_asignado' })
  usuario_asignado: Usuario;

  @ManyToOne(() => Departamento, departamento => departamento.id)
  @JoinColumn({ name: 'id_departamento' })
  departamento: Departamento;

  @ManyToOne(() => Categoria, categoria => categoria.id)
  @JoinColumn({ name: 'id_categoria' })
  categoria: Categoria;
}