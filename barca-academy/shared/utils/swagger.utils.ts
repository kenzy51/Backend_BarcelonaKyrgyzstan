import { INestApplication } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

export function setupSwagger(app: INestApplication): void {
  const options = new DocumentBuilder()
    .setTitle('QTIM News API')
    .addServer('api/v1', 'Version 1 of the API')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, options);
  SwaggerModule.setup('docs', app, document);
}

export const VALIDATION_ERROR_EXAMPLE = {
  statusCode: 400,
  message: ['email must be an email'],
  error: 'Bad Request',
};

export const EXAMPLE_USER = {
  id: '123',
  firstName: 'Tom',
  lastName: 'Sample',
};
