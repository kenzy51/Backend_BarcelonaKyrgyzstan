import { ExecutionContext, Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { CookieTypes, UserTypes } from '@shared/enums';
import { RedisService } from '@liaoliaots/nestjs-redis';
import { ConfigService } from '@nestjs/config';
import { Reflector } from '@nestjs/core';
import { JwtService } from '@nestjs/jwt';
import { UserAuthService } from '@src/modules/user/auth/services';
import { AuthGuardType, IS_PUBLIC_KEY } from '@shared/constants';
import { Request } from 'express';

@Injectable()
export class JwtAuthGuard extends AuthGuard(AuthGuardType.JwtAccess) {}

@Injectable()
export class JwtAuthGuardRedis extends AuthGuard(AuthGuardType.JwtAccess) {
  protected role = UserTypes.user;

  constructor(
    private readonly _redisService: RedisService,
    private readonly _config: ConfigService,
    private readonly _reflector: Reflector,
    private readonly _jwtService: JwtService,
    private readonly _userAuthService: UserAuthService,
  ) {
    super();
  }

  async canActivate(context: ExecutionContext) {
    const isPublic = this._reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (isPublic) return true;

    const superActivate = await super.canActivate(context);
    if (!superActivate) return false;

    const request = context.switchToHttp().getRequest();
    const token = request.headers.authorization.split(' ')[1];
    const payload: any = this._jwtService.decode(token);
    if (payload.createdAt) return false;
    const cacheToken = await this._redisService
      .getClient(this._config.get('redis.jwtClient'))
      .get(`${this.role}:${token}`);
    return cacheToken && this._userAuthService.checkUserValid(token);
  }
}

@Injectable()
export class JwtAuthGuardRedisRefresh extends AuthGuard(
  AuthGuardType.JwtRefresh,
) {
  protected role = UserTypes.user;
  constructor(
    private readonly _redisService: RedisService,
    private readonly _config: ConfigService,
    private readonly _userAuthService: UserAuthService,
  ) {
    super();
  }

  async canActivate(context: ExecutionContext) {
    const superActivate = await super.canActivate(context);
    if (!superActivate) return false;
    const request: Request = context.switchToHttp().getRequest();
    const token = request.cookies[CookieTypes.jwtRefresh];
    const cacheToken = await this._redisService
      .getClient(this._config.get('redis.jwtClient'))
      .get(`${this.role}:${token}`);
    return cacheToken && this._userAuthService.checkUserValid(token);
  }
}

@Injectable()
export class AuthGuardGoogle extends AuthGuard(AuthGuardType.google) {}

@Injectable()
export class JwtAuthGuardFacebook extends AuthGuard(AuthGuardType.facebook) {}
