import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserEntity, UserVerificationEntity } from '@src/entities';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { UserCrudService } from '@src/modules/user/crud/services';
import { UserAuthController } from '@src/modules/user/auth/controllers';
import { UserCrudController } from '@src/modules/user/crud/controllers';
import { UserAuthService } from '@src/modules/user/auth/services';
import { UserEmailUniqueValidator } from '@src/modules/user/validators';
import { UserNotifyService } from '@src/modules/user/auth/services/user.notify.service';
import { MailModule } from '@src/modules/core/mail/mail.module';
import { S3Module } from '@src/modules/core/s3/s3.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([UserEntity, UserVerificationEntity]),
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
  controllers: [UserAuthController, UserCrudController],
  providers: [
    UserAuthService,
    UserEmailUniqueValidator,
    UserCrudService,
    UserNotifyService,
  ],
  exports: [UserAuthService, UserCrudService],
})
export class UserModule {}
