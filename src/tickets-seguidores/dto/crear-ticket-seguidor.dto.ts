import { IsInt } from 'class-validator';

export class CrearTicketSeguidorDto {
  @IsInt()
  id_ticket: number;

  @IsInt()
  id_usuario: number;
}