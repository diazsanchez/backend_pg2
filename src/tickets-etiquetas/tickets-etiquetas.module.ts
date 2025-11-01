import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TicketsEtiquetasService } from './tickets-etiquetas.service';
import { TicketsEtiquetasController } from './tickets-etiquetas.controller';
import { TicketEtiqueta } from './entities/ticket-etiqueta.entity';

@Module({
  imports: [TypeOrmModule.forFeature([TicketEtiqueta])],
  controllers: [TicketsEtiquetasController],
  providers: [TicketsEtiquetasService],
  exports: [TicketsEtiquetasService],
})
export class TicketsEtiquetasModule {}