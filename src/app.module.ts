import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { UsuariosModule } from './usuarios/usuarios.module';
import { DepartamentosModule } from './departamentos/departamentos.module';
import { CategoriasModule } from './categorias/categorias.module';
import { TicketsModule } from './tickets/tickets.module';
import { ComentariosModule } from './comentarios/comentarios.module';
import { EtiquetasModule } from './etiquetas/etiquetas.module';
import { TicketsSeguidoresModule } from './tickets-seguidores/tickets-seguidores.module';
import { TicketsEtiquetasModule } from './tickets-etiquetas/tickets-etiquetas.module';
import { TicketsAsignacionesModule } from './tickets-asignaciones/tickets-asignaciones.module';
import { AdjuntosModule } from './adjuntos/adjuntos.module';
import { JwtStrategy } from './common/strategies/jwt.strategy';

@Module({
  imports: [
    ConfigModule.forRoot(),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST,
      port: +process.env.DB_PORT,
      database: process.env.DB_NAME,
      username: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      autoLoadEntities: true,
      synchronize: true,
    }),
    JwtModule.register({
      global: true,
      secret: 'pg2_2025',
      signOptions: { expiresIn: '1d' },
    }),
    UsuariosModule,
    DepartamentosModule,
    CategoriasModule,
    TicketsModule,
    ComentariosModule,
    EtiquetasModule,
    TicketsSeguidoresModule,
    TicketsEtiquetasModule,
    TicketsAsignacionesModule,
    AdjuntosModule,
  ],
  controllers: [],
  providers: [JwtStrategy],
})
export class AppModule { }
