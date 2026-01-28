import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MailModule } from '@src/modules/core/mail/mail.module';
import { S3Module } from '@src/modules/core/s3/s3.module';
import { AdminAuthController } from '@src/modules/admin/auth/controllers';
import { AdminCrudController } from '@src/modules/admin/crud/controllers';
import { AdminAuthService } from '@src/modules/admin/auth/services';
import { AdminCrudService } from '@src/modules/admin/crud/services';

@Module({
  imports: [
    TypeOrmModule.forFeature(),
    JwtModule.registerAsync({
      imports: [ConfigModule],
      useFactory: async (config: ConfigService) => ({
        secret: config.get('jwt.secret'),
        signOptions: { expiresIn: config.get('jwt.expiresIn') },
      }),
      inject: [ConfigService],
    }),
    MailModule,
    S3Module,
  ],
  controllers: [AdminAuthController, AdminCrudController],
  providers: [AdminAuthService, AdminCrudService],
  exports: [AdminAuthService, AdminCrudService],
})
export class AdminModule {}
