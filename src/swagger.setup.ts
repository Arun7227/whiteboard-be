import { INestApplication } from '@nestjs/common';
import {} from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

export const setupSwagger = (app: INestApplication): void => {
  const swaggerConfig = new DocumentBuilder()
    .addBearerAuth()
    .setTitle('whiteboard')
    .setDescription('api documentation')
    .setVersion('1.0')
    .addTag('whiteboard')
    .build();
  const swaggerDocumentFactory = () =>
    SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('api', app, swaggerDocumentFactory);
};
