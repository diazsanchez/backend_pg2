import { PartialType } from '@nestjs/mapped-types';
import { CrearTicketDto } from './crear-ticket.dto';

export class ActualizarTicketDto extends PartialType(CrearTicketDto) {}