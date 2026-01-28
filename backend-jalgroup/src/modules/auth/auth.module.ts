import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { UserEntity, UserVerificationEntity } from '@src/entities';
import { UserModule } from '@src/modules/user/user.module';
import {
  // AuthFacebookStrategy,
  AuthGoogleStrategy,
  JwtStrategy,
  JwtrefreshStrategy,
} from '@src/modules/auth/strategies';

@Module({
  imports: [
    TypeOrmModule.forFeature([UserEntity, UserVerificationEntity]),
    JwtModule.register({}),
    UserModule,
    PassportModule,
  ],
  providers: [
    JwtStrategy,
    JwtrefreshStrategy,
    AuthGoogleStrategy,
    // AuthFacebookStrategy,
  ],
})
export class AuthModule {}
