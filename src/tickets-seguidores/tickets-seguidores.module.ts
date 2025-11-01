import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TicketsSeguidoresService } from './tickets-seguidores.service';
import { TicketsSeguidoresController } from './tickets-seguidores.controller';
import { TicketSeguidor } from './entities/ticket-seguidor.entity';

@Module({
  imports: [TypeOrmModule.forFeature([TicketSeguidor])],
  controllers: [TicketsSeguidoresController],
  providers: [TicketsSeguidoresService],
  exports: [TicketsSeguidoresService],
})
export class TicketsSeguidoresModule {}