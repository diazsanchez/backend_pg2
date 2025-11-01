import { IsInt } from 'class-validator';

export class CrearTicketEtiquetaDto {
  @IsInt()
  id_ticket: number;

  @IsInt()
  id_etiqueta: number;
}