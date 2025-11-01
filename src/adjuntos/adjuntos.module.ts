import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AdjuntosService } from './adjuntos.service';
import { AdjuntosController } from './adjuntos.controller';
import { Adjunto } from './entities/adjunto.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Adjunto])],
  controllers: [AdjuntosController],
  providers: [AdjuntosService],
  exports: [AdjuntosService],
})
export class AdjuntosModule {}