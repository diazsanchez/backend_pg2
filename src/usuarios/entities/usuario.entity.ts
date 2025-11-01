import { Column, Entity, PrimaryGeneratedColumn, BeforeInsert } from 'typeorm';
import * as bcrypt from 'bcrypt';

export enum RolUsuario {
  ADMIN = 'admin',
  USUARIO = 'usuario',
  TECNICO = 'tecnico'
}

@Entity('usuarios')
export class Usuario {

    @PrimaryGeneratedColumn()
    id: number;

    @Column('citext', {
        nullable: false,
        unique: true,
    })
    nombre_usuario: string;

    @Column('citext', {
        unique: true,
        nullable: false,
    })
    correo_electronico: string;

    @Column('text', {
        nullable: false,
    })
    contrasena_hash: string;

    @Column({
        type: 'enum',
        enum: RolUsuario,
        default: RolUsuario.USUARIO,
        nullable: false,
    })
    rol: RolUsuario;

    @Column({
        nullable: false,
        default: true,
    })
    activo: boolean;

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

    @BeforeInsert()
    async encriptarDatos() {
        const salt = await bcrypt.genSalt();
        this.contrasena_hash = await bcrypt.hash(this.contrasena_hash, salt);
    }
}
