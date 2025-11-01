import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TicketsAsignacionesService } from './tickets-asignaciones.service';
import { TicketsAsignacionesController } from './tickets-asignaciones.controller';
import { TicketAsignacion } from './entities/ticket-asignacion.entity';

@Module({
  imports: [TypeOrmModule.forFeature([TicketAsignacion])],
  controllers: [TicketsAsignacionesController],
  providers: [TicketsAsignacionesService],
  exports: [TicketsAsignacionesService],
})
export class TicketsAsignacionesModule {}