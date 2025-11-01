import { PartialType } from '@nestjs/mapped-types';
import { CrearComentarioDto } from './crear-comentario.dto';

export class ActualizarComentarioDto extends PartialType(CrearComentarioDto) {}