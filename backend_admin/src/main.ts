import { NestFactory, Reflector } from '@nestjs/core';
import { AppModule } from './app.module';
import { setupSwagger } from '@shared/utils';
import { useContainer } from 'class-validator';
import {
  ClassSerializerInterceptor,
  Logger as Log,
  ValidationPipe,
} from '@nestjs/common';
import helmet from 'helmet';
import * as process from 'process';
import cookieParser from 'cookie-parser';
import { AdminAuthService } from '@modules/admin/auth/services';
import { AdminRolesTypes } from '@shared/enums';

const DEFAULT_PORT = 3000;
async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  setupSwagger(app);

  useContainer(app.select(AppModule), { fallbackOnErrors: true });

  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      whitelist: true,
      forbidNonWhitelisted: true,
    }),
  );

  const reflector = app.get(Reflector);
  app.useGlobalInterceptors(new ClassSerializerInterceptor(reflector));

  const logger = new Log('Bootstrap');
  app.useLogger(logger);

  app.use(helmet());
  app.use(cookieParser());
  app.setGlobalPrefix('api/v1');
  app.enableCors({
    origin: process.env.CLIENT_URL || 'http://localhost:4000',
    credentials: true,
  });

  const adminAuthService = app.get(AdminAuthService);

  const registerDto = {
    username: process.env.ADMIN_USERNAME,
    password: process.env.ADMIN_PASSWORD,
    role: AdminRolesTypes.superAdmin,
  };
  const admin = await adminAuthService.findByUsername(registerDto.username);
  if (!admin) {
    await adminAuthService.register(registerDto, admin);
    logger.log('Registered successfully');
  }

  await await app.listen(process.env.PORT || DEFAULT_PORT).then(async () => {
    logger.log(`Server is listening on ${await app.getUrl()}`);
  });
}
bootstrap();
