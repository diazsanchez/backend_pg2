import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { AllExceptionsFilter } from './common/filters/http-exception.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors();
  
  app.setGlobalPrefix('tickets');

  // Filtro global para manejo de excepciones
  app.useGlobalFilters(new AllExceptionsFilter());

  // Validación global con mensajes mejorados
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      exceptionFactory: (errors) => {
        const messages = errors.map(error => ({
          field: error.property,
          constraints: error.constraints,
          value: error.value,
        }));
        return {
          statusCode: 400,
          message: 'Error de validación en los datos enviados',
          errors: messages,
        };
      },
    })
  );

  await app.listen(3000);
}
bootstrap();
