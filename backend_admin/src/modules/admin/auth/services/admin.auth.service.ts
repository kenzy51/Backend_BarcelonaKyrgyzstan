import {
  ConflictException,
  ForbiddenException,
  HttpException,
  Injectable,
} from '@nestjs/common';
import { RedisService } from '@liaoliaots/nestjs-redis';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { TokenPair } from '@shared/constants';
import Redis from 'ioredis';
import { UserTypes } from '@shared/enums';
import { IAccessPayload, IRefreshPayload } from '@modules/auth/interface';
import { AdminAuthRepository } from '@modules/admin/auth/repositories';
import { compareHash, generateHash } from '@shared/utils';
import { AdminEntity } from '@src/entities';
import { RegisterDto } from '@modules/admin/auth/dto';
import { CreateAdmin } from '@modules/admin/auth/types';

@Injectable()
export class AdminAuthService {
  constructor(
    private readonly _redisService?: RedisService,
    private readonly _jwtService?: JwtService,
    private readonly _config?: ConfigService,
    private readonly _adminAuthRepository?: AdminAuthRepository,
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

  async validateAdmin(
    username: string,
    password: string,
  ): Promise<AdminEntity> {
    const admin = await this._adminAuthRepository.findByUsername(username);
    if (!admin) throw new ForbiddenException('Неверный username или пароль');

    if (!admin.passwordHash) {
      throw new HttpException(
        'There is a problem with your login please contact your administrator',
        403,
      );
    }

    const passwordCorrect = await compareHash(password, admin.passwordHash);

    if (!passwordCorrect) {
      throw new ForbiddenException('Wrong password or email');
    }

    return admin;
  }

  async login(username: string, password: string): Promise<TokenPair> {
    const admin = await this.validateAdmin(username, password);
    const payload = {
      username: admin.username,
      id: admin.id,
      role: admin.role,
    };

    const { accessToken, refreshToken } = this.getTokenPair(payload);
    await this._validateTokens(accessToken, refreshToken);

    return { accessToken, refreshToken, role: admin.role };
  }

  async register(
    registerDto: RegisterDto,
    adminExisted?: AdminEntity,
  ): Promise<AdminEntity> {
    if (!adminExisted) {
      const existedAdmin = await this._adminAuthRepository.findByUsername(
        registerDto.username,
      );
      if (existedAdmin)
        throw new ConflictException(
          'Администратор с таким username уже существует.',
        );
    }
    const { password, ...payloadData } = registerDto;
    const passwordHash = await generateHash(password);

    const registerPayload: CreateAdmin = {
      lastPasswordResetDate: new Date(),
      passwordHash,
      ...payloadData,
    };

    return await this._adminAuthRepository.saveAdmin(registerPayload);
  }

  async logout(accessToken: string): Promise<{ message: string }> {
    const refreshToken = await this._jwtRefreshClient.get(
      `${UserTypes.admin}:${accessToken}`,
    );

    if (!refreshToken) throw new HttpException('Невалидный токен', 403);

    await this._deleteTokens(refreshToken);

    return {
      message: 'You logout successfully',
    };
  }

  private async _deleteTokens(refreshToken: string) {
    const accessToken = await this._jwtRefreshClient.get(
      `${UserTypes.admin}:${refreshToken}`,
    );
    await this._jwtClient.del(`${UserTypes.admin}:${accessToken}`);
    await this._jwtClient.del(`${UserTypes.admin}:${refreshToken}`);
  }

  private async _validateTokens(accessToken, refreshToken) {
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

    if (eitherFailed) throw new Error(`Admin storeSession(): unable to set`);

    return true;
  }

  async refresh(oldRefreshToken: string) {
    await this._deleteTokens(oldRefreshToken);
    const { accessToken, refreshToken } = this.getTokenPair();
    await this._validateTokens(accessToken, refreshToken);
    return { accessToken, refreshToken };
  }

  async findByUsername(username: string): Promise<AdminEntity> {
    return await this._adminAuthRepository.findByUsername(username);
  }

  private getTokenPair(
    accessPayload?: IAccessPayload,
    refreshPayload?: IRefreshPayload,
  ) {
    return {
      accessToken: this._jwtService.sign(
        {
          ...accessPayload,
          createdAt: Date.now(),
        },
        {
          secret: this._config.get('jwt.secretAccess'),
        },
      ),
      refreshToken: this._jwtService.sign(
        {
          ...refreshPayload,
          createdAt: Date.now(),
        },
        {
          secret: this._config.get('jwt.secretRefresh'),
        },
      ),
    };
  }
}
