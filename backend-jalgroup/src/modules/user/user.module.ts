import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import {
  ReplyReadEntity,
  UserEntity,
  UserVerificationEntity,
} from '@src/entities';
import { JwtModule } from '@nestjs/jwt';
import { UserCrudService } from '@src/modules/user/crud/services';
import { UserAuthController } from '@src/modules/user/auth/controllers';
import { UserCrudController } from '@src/modules/user/crud/controllers';
import { UserAuthService } from '@src/modules/user/auth/services';
import { UserEmailUniqueValidator } from '@src/modules/user/validators';
import { UserNotifyService } from '@src/modules/user/auth/services';
import { MailModule } from '@src/modules/core/mail/mail.module';
import { UserRepository } from './repositories';
import { ScheduleModule } from '@nestjs/schedule';
import { MinioModule } from '../minio/minio.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      UserEntity,
      ReplyReadEntity,
      UserVerificationEntity,
    ]),
    JwtModule.register({}),
    ScheduleModule.forRoot(),
    MailModule,
    MinioModule,
  ],
  controllers: [UserAuthController, UserCrudController],
  providers: [
    UserAuthService,
    UserEmailUniqueValidator,
    UserCrudService,
    UserRepository,
    UserNotifyService,
  ],
  exports: [UserRepository, UserAuthService],
})
export class UserModule {}
