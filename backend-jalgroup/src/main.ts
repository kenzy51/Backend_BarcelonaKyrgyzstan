import { NestFactory, Reflector } from '@nestjs/core';
import { AppModule } from './app.module';
import { setupSwagger } from '@shared/utils';
import { useContainer } from 'class-validator';
import {
  ClassSerializerInterceptor,
  ValidationPipe,
  Logger as Log,
  Logger,
} from '@nestjs/common';
import helmet from 'helmet';
import * as process from 'process';
import cookieParser from 'cookie-parser';
import { ConfigService } from '@nestjs/config';
import { TranslationInterceptor } from '@shared/interceptors';
import { HttpErrorFilter } from '@shared/filters';

const DEFAULT_PORT = 3000;
async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const config = app.get(ConfigService);
  const reflector = app.get(Reflector);
  const logger = new Log('Bootstrap');

  setupSwagger(app);
  useContainer(app.select(AppModule), { fallbackOnErrors: true });

  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      whitelist: true,
      forbidUnknownValues: true,
      forbidNonWhitelisted: true,
    }),
  );
  app.useGlobalInterceptors(
    new ClassSerializerInterceptor(reflector),
    new TranslationInterceptor(),
  );
  app.useLogger(logger);
  app.useGlobalFilters(new HttpErrorFilter(new Logger()));
  app.use(helmet(), cookieParser(process.env.AUTH_JWT_SECRET));
  app.setGlobalPrefix('api/v1');
  app.enableCors(config.get('cors'));

  await app.listen(process.env.PORT || DEFAULT_PORT).then(async () => {
    logger.log(`Server is listening on ${await app.getUrl()}`);
  });
}
bootstrap();
