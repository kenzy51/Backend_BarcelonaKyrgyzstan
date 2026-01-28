import { ExtractJwt, Strategy as StrategyJwt } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Request } from 'express';
import { CookieTypes } from '@shared/enums';
import { AuthGuardType } from '@constants/index';
import { IAccessPayload, IRefreshPayload } from '../interface';
import { InjectRepository } from '@nestjs/typeorm';
import { UserEntity } from '@src/entities';
import { Repository } from 'typeorm';
import {
  Strategy as StrategyGoogle,
  VerifyCallback,
} from 'passport-google-oauth2';
@Injectable()
export class JwtStrategy extends PassportStrategy(StrategyJwt) {
  constructor(readonly config: ConfigService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: config.get('jwt.secretAccess'),
    });
  }

  async validate(payload: IAccessPayload): Promise<IAccessPayload> {
    return payload;
  }
}

@Injectable()
export class JwtrefreshStrategy extends PassportStrategy(
  StrategyJwt,
  AuthGuardType.JwtRefresh,
) {
  constructor(readonly config: ConfigService) {
    super({
      jwtFromRequest: (req: Request) => req.cookies[CookieTypes.jwtRefresh],
      ignoreExpiration: false,
      secretOrKey: config.get('jwt.secretRefresh'),
    });
  }

  async validate(payload: IRefreshPayload): Promise<IRefreshPayload> {
    return payload;
  }
}

@Injectable()
export class AuthGoogleStrategy extends PassportStrategy(
  StrategyGoogle,
  AuthGuardType.google,
) {
  constructor(
    @InjectRepository(UserEntity)
    private userRepository: Repository<UserEntity>,
    private readonly _config: ConfigService,
  ) {
    super(_config.get('google'));
  }

  async validate(
    _accessToken: string,
    _refreshToken: string,
    profile: any,
    done: VerifyCallback,
  ): Promise<any> {
    const { id, name, emails, photos } = profile;
    const user = {
      provider: 'google',
      providerId: id,
      email: emails[0].value,
      name: `${name.givenName} ${name.familyName}`,
      picture: photos[0].value,
    };

    done(null, user);
  }
}

// @Injectable()
// export class AuthFacebookStrategy extends PassportStrategy(
//   Strategy,
//   AuthGuardType.facebook,
// ) {}
