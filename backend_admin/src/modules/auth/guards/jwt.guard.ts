import {
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { AdminRolesTypes, UserTypes } from '@shared/enums';
import { RedisService } from '@liaoliaots/nestjs-redis';
import { ConfigService } from '@nestjs/config';
import { Reflector } from '@nestjs/core';
import { AuthGuardType } from '@shared/constants';
import { Request } from 'express';
import { CookieTypes } from '@shared/enums/jwt-cookie.type';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class JwtAuthGuardRedis extends AuthGuard(AuthGuardType.JwtAccess) {
  protected role = AdminRolesTypes.superAdmin;

  constructor(
    private readonly redisService: RedisService,
    private readonly config: ConfigService,
    private readonly reflector: Reflector,
    private readonly _jwtService: JwtService,
  ) {
    super();
  }

  async canActivate(context: ExecutionContext) {
    const superActivate = await super.canActivate(context);
    if (!superActivate) {
      return false;
    }

    const request = context.switchToHttp().getRequest();
    const token = request.headers.authorization.split(' ')[1];

    await this._checkToken(token);

    const cacheToken = await this.redisService
      .getClient(this.config.get('redis.jwtClient'))
      .get(`${UserTypes.admin}:${token}`);
    return cacheToken ? true : false;
  }

  private async _checkToken(accessToken: string): Promise<void> {
    const payload: any = this._jwtService.decode(accessToken);
    if (
      this.role !== payload.role &&
      payload.role !== AdminRolesTypes.superAdmin
    )
      throw new ForbiddenException(`You must be ${this.role}`);
  }
}

@Injectable()
export class JwtAuthExperienceGuardRedis extends AuthGuard(
  AuthGuardType.JwtAccess,
) {
  protected role = AdminRolesTypes.adminExperience;

  constructor(
    private readonly redisService: RedisService,
    private readonly config: ConfigService,
    private readonly reflector: Reflector,
    private readonly _jwtService: JwtService,
  ) {
    super();
  }

  async canActivate(context: ExecutionContext) {
    const superActivate = await super.canActivate(context);
    if (!superActivate) {
      return false;
    }

    const request = context.switchToHttp().getRequest();
    const token = request.headers.authorization.split(' ')[1];

    await this._checkToken(token);

    const cacheToken = await this.redisService
      .getClient(this.config.get('redis.jwtClient'))
      .get(`${UserTypes.admin}:${token}`);
    return cacheToken ? true : false;
  }

  private async _checkToken(accessToken: string): Promise<void> {
    const payload: any = this._jwtService.decode(accessToken);
    if (
      this.role !== payload.role &&
      payload.role !== AdminRolesTypes.superAdmin
    )
      throw new ForbiddenException(`You must be ${this.role}`);
  }
}

@Injectable()
export class JwtAuthJalgroupGuardRedis extends AuthGuard(
  AuthGuardType.JwtAccess,
) {
  protected role = AdminRolesTypes.adminJalgroup;

  constructor(
    private readonly redisService: RedisService,
    private readonly config: ConfigService,
    private readonly reflector: Reflector,
    private readonly _jwtService: JwtService,
  ) {
    super();
  }

  async canActivate(context: ExecutionContext) {
    const superActivate = await super.canActivate(context);
    if (!superActivate) {
      return false;
    }

    const request = context.switchToHttp().getRequest();
    const token = request.headers.authorization.split(' ')[1];

    await this._checkToken(token);

    const cacheToken = await this.redisService
      .getClient(this.config.get('redis.jwtClient'))
      .get(`${UserTypes.admin}:${token}`);
    return cacheToken ? true : false;
  }

  private async _checkToken(accessToken: string): Promise<void> {
    const payload: any = this._jwtService.decode(accessToken);
    if (
      this.role !== payload.role &&
      payload.role !== AdminRolesTypes.superAdmin
    )
      throw new ForbiddenException(`You must be ${this.role}`);
  }
}

@Injectable()
export class JwtAuthStoreGuardRedis extends AuthGuard(AuthGuardType.JwtAccess) {
  protected role = AdminRolesTypes.adminStore;

  constructor(
    private readonly redisService: RedisService,
    private readonly config: ConfigService,
    private readonly reflector: Reflector,
    private readonly _jwtService: JwtService,
  ) {
    super();
  }

  async canActivate(context: ExecutionContext) {
    const superActivate = await super.canActivate(context);
    if (!superActivate) {
      return false;
    }

    const request = context.switchToHttp().getRequest();
    const token = request.headers.authorization.split(' ')[1];

    await this._checkToken(token);

    const cacheToken = await this.redisService
      .getClient(this.config.get('redis.jwtClient'))
      .get(`${UserTypes.admin}:${token}`);
    return cacheToken ? true : false;
  }

  private async _checkToken(accessToken: string): Promise<void> {
    const payload: any = this._jwtService.decode(accessToken);
    if (
      this.role !== payload.role &&
      payload.role !== AdminRolesTypes.superAdmin
    )
      throw new ForbiddenException(`You must be ${this.role}`);
  }
}

@Injectable()
export class JwtAuthExperienceOrJalgroupGuardRedis extends AuthGuard(
  AuthGuardType.JwtAccess,
) {
  constructor(
    private readonly redisService: RedisService,
    private readonly config: ConfigService,
    private readonly reflector: Reflector,
    private readonly _jwtService: JwtService,
  ) {
    super();
  }

  async canActivate(context: ExecutionContext) {
    const superActivate = await super.canActivate(context);
    if (!superActivate) {
      return false;
    }

    const request = context.switchToHttp().getRequest();
    const token = request.headers.authorization.split(' ')[1];

    await this._checkToken(token);

    const cacheToken = await this.redisService
      .getClient(this.config.get('redis.jwtClient'))
      .get(`${UserTypes.admin}:${token}`);
    return cacheToken ? true : false;
  }

  private async _checkToken(accessToken: string): Promise<void> {
    const payload: any = this._jwtService.decode(accessToken);
    if (
      payload.role !== AdminRolesTypes.superAdmin &&
      payload.role !== AdminRolesTypes.adminExperience &&
      payload.role !== AdminRolesTypes.adminJalgroup
    )
      throw new ForbiddenException(
        `You must be ${AdminRolesTypes.adminExperience} or ${AdminRolesTypes.adminJalgroup}`,
      );
  }
}

@Injectable()
export class JwtAuthAnyRoleGuardRedis extends AuthGuard(
  AuthGuardType.JwtAccess,
) {
  constructor(
    private readonly redisService: RedisService,
    private readonly config: ConfigService,
    private readonly reflector: Reflector,
    private readonly _jwtService: JwtService,
  ) {
    super();
  }

  async canActivate(context: ExecutionContext) {
    const superActivate = await super.canActivate(context);
    if (!superActivate) {
      return false;
    }

    const request = context.switchToHttp().getRequest();
    const token = request.headers.authorization.split(' ')[1];

    await this._checkToken(token);

    const cacheToken = await this.redisService
      .getClient(this.config.get('redis.jwtClient'))
      .get(`${UserTypes.admin}:${token}`);
    return cacheToken ? true : false;
  }

  private async _checkToken(accessToken: string): Promise<void> {
    const payload: any = this._jwtService.decode(accessToken);
    if (
      payload.role !== AdminRolesTypes.superAdmin &&
      payload.role !== AdminRolesTypes.adminExperience &&
      payload.role !== AdminRolesTypes.adminJalgroup &&
      payload.role !== AdminRolesTypes.adminStore
    )
      throw new ForbiddenException(
        `You must be ${AdminRolesTypes.adminExperience} or ${AdminRolesTypes.adminJalgroup}`,
      );
  }
}

@Injectable()
export class JwtAuthGuardRedisRefresh extends AuthGuard(
  AuthGuardType.JwtRefresh,
) {
  protected role = AdminRolesTypes.superAdmin;
  constructor(
    private readonly _redisService: RedisService,
    private readonly _config: ConfigService,
  ) {
    super();
  }

  async canActivate(context: ExecutionContext) {
    const superActivate = await super.canActivate(context);
    if (!superActivate) return false;
    const request: Request = context.switchToHttp().getRequest();
    const token = request.cookies[CookieTypes.RTSecure];
    const cacheToken = await this._redisService
      .getClient(this._config.get('redis.jwtClient'))
      .get(`${UserTypes.admin}:${token}`);
    return cacheToken ? true : false;
  }
}
