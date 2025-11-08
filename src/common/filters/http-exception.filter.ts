import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { Response } from 'express';
import { QueryFailedError } from 'typeorm';

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let message = 'Error interno del servidor';
    let details: any = null;

    // Manejo de excepciones HTTP de NestJS
    if (exception instanceof HttpException) {
      status = exception.getStatus();
      const exceptionResponse = exception.getResponse();
      message = typeof exceptionResponse === 'string' 
        ? exceptionResponse 
        : (exceptionResponse as any).message || message;
      details = typeof exceptionResponse === 'object' ? exceptionResponse : null;
    }
    // Manejo de errores de TypeORM/PostgreSQL
    else if (exception instanceof QueryFailedError) {
      status = HttpStatus.BAD_REQUEST;
      const error = exception as any;

      // Violación de clave única (unique constraint)
      if (error.code === '23505') {
        const match = error.detail?.match(/Key \((.*?)\)=\((.*?)\)/);
        const field = match ? match[1] : 'campo';
        const value = match ? match[2] : 'valor';
        message = `El ${field} '${value}' ya existe en el sistema`;
        details = {
          error: 'DUPLICATE_ENTRY',
          field,
          value,
        };
      }
      // Violación de clave foránea (foreign key constraint)
      else if (error.code === '23503') {
        const match = error.detail?.match(/Key \((.*?)\)=\((.*?)\)/);
        const field = match ? match[1] : 'campo';
        const value = match ? match[2] : 'ID';
        message = `El ${field} con valor '${value}' no existe. Por favor verifica que el ID sea válido.`;
        details = {
          error: 'FOREIGN_KEY_VIOLATION',
          field,
          value,
          hint: `Asegúrate de que el registro relacionado existe en la base de datos`,
        };
      }
      // Violación de restricción not null
      else if (error.code === '23502') {
        const column = error.column || 'campo requerido';
        message = `El campo '${column}' es obligatorio y no puede estar vacío`;
        details = {
          error: 'NOT_NULL_VIOLATION',
          field: column,
        };
      }
      // Tipo de dato inválido
      else if (error.code === '22P02') {
        message = 'Tipo de dato inválido en uno de los campos';
        details = {
          error: 'INVALID_DATA_TYPE',
          hint: 'Verifica que los tipos de datos sean correctos (números, textos, fechas, etc.)',
        };
      }
      // Error genérico de base de datos
      else {
        message = `Error de base de datos: ${error.message}`;
        details = {
          error: 'DATABASE_ERROR',
          code: error.code,
        };
      }
    }
    // Errores de validación de class-validator
    else if (exception instanceof Error) {
      if (exception.message.includes('Validation failed')) {
        status = HttpStatus.BAD_REQUEST;
        message = 'Error de validación en los datos enviados';
        details = {
          error: 'VALIDATION_ERROR',
          message: exception.message,
        };
      } else {
        message = exception.message || 'Error inesperado';
        details = {
          error: 'UNKNOWN_ERROR',
          stack: process.env.NODE_ENV === 'development' ? exception.stack : undefined,
        };
      }
    }

    // Respuesta estructurada
    const errorResponse: any = {
      statusCode: status,
      message,
      timestamp: new Date().toISOString(),
      path: ctx.getRequest().url,
    };

    // Agregar detalles solo si existen
    if (details) {
      errorResponse.details = details;
    }

    response.status(status).json(errorResponse);
  }
}
