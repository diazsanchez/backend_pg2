import { PartialType } from '@nestjs/mapped-types';
import { CrearEtiquetaDto } from './crear-etiqueta.dto';

export class ActualizarEtiquetaDto extends PartialType(CrearEtiquetaDto) {}