import { HttpException, Injectable } from '@nestjs/common';
import { RedisService } from '@liaoliaots/nestjs-redis';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { TokenPair } from '@shared/constants';
import Redis from 'ioredis';
import { UserTypes } from '@shared/enums';
import { AdminCrudService } from '@src/modules/admin/crud/services';

@Injectable()
export class AdminAuthService {
  constructor(
    private readonly _redisService: RedisService,
    private readonly _crudService: AdminCrudService,
    private readonly _jwtService: JwtService,
    private readonly _config: ConfigService,
  ) {
    this._jwtClient = this._redisService.getClient(
      this._config.get('redis.jwtClient'),
    );

    this._jwtRefreshClient = this._redisService.getClient(
      this._config.get('redis.jwtRefreshClient'),
    );
  }

  private readonly _jwtClient: Redis;
  private readonly _jwtRefreshClient: Redis;

  async validateAdmin(username: string, password: string): Promise<any> {
    const usernameCorrect =
      username === this._config.get<string>('admin.username');

    const passwordCorrect =
      password === this._config.get<string>('admin.password');

    if (passwordCorrect && usernameCorrect) {
      return {
        id: 1,
        password,
      };
    }

    return null;
  }

  async login(username: string, password: string): Promise<TokenPair> {
    const admin = await this.validateAdmin(username, password);
    if (!admin) throw new HttpException('Неверный username или пароль', 403);
    const payload = { username: admin.username, id: admin.id };

    const accessToken = this._jwtService.sign(payload);
    const refreshToken = this._jwtService.sign({
      ...payload,
      createdAt: new Date(),
    });

    await this._validateTokens(accessToken, refreshToken, admin.id);

    return { accessToken, refreshToken };
  }

  async logout(accessToken: string): Promise<{ message: string }> {
    const refreshToken = await this._jwtRefreshClient.get(
      `${UserTypes.admin}:${accessToken}`,
    );

    if (!refreshToken) throw new HttpException('Невалидный токен', 403);

    await this._deleteTokens(accessToken, refreshToken);

    return {
      message: 'You logout successfully',
    };
  }

  private async _deleteTokens(accessToken: string, refreshToken: string) {
    return await Promise.all([
      this._jwtClient.del(`${UserTypes.admin}:${accessToken}`),
      this._jwtRefreshClient.del(`${UserTypes.admin}:${refreshToken}`),
    ]);
  }

  private async _validateTokens(accessToken, refreshToken, id) {
    const accessResponse = await this._jwtClient.setex(
      `${UserTypes.admin}:${accessToken}`,
      this._config.get('redis.expiresInSeconds'),
      refreshToken,
    );

    const refreshResponse = await this._jwtRefreshClient.setex(
      `${UserTypes.admin}:${refreshToken}`,
      this._config.get('redis.refreshExpiresInSeconds'),
      accessToken,
    );

    const eitherFailed = accessResponse !== 'OK' || refreshResponse !== 'OK';

    if (eitherFailed)
      throw new Error(`Admin storeSession(): unable to set ${id}`);

    return true;
  }
}
