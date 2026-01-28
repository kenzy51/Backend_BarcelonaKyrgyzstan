import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AuthGuardType } from '@constants/index';
import { Request } from 'express';
import { CookieTypes } from '@shared/enums/jwt-cookie.type';
import { IAccessPayload, IRefreshPayload } from '@modules/auth/interface';

@Injectable()
export class JwtAccessStrategy extends PassportStrategy(
  Strategy,
  AuthGuardType.JwtAccess,
) {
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
export class JwtRefreshStrategy extends PassportStrategy(
  Strategy,
  AuthGuardType.JwtRefresh,
) {
  constructor(readonly config: ConfigService) {
    super({
      jwtFromRequest: (req: Request) => req.cookies[CookieTypes.RTSecure],
      ignoreExpiration: false,
      secretOrKey: config.get('jwt.secretRefresh'),
    });
  }

  async validate(payload: IRefreshPayload): Promise<IRefreshPayload> {
    return payload;
  }
}
