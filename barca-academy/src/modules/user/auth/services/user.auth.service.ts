import {
  HttpException,
  HttpStatus,
  Injectable,
  InternalServerErrorException,
  Logger,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { UserEntity, UserVerificationEntity } from '@src/entities';
import { Repository } from 'typeorm';
import { RedisService } from '@liaoliaots/nestjs-redis';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import Redis from 'ioredis';
import {
  EmailDto,
  RegisterDto,
  VerifyEmailDto,
  VerifyEmailResponseDto,
} from '@src/modules/user/auth/dto';
import { TokenPair } from '@shared/constants';
import { UserTypes } from '@shared/enums';
import {
  compareHash,
  generateHash,
  generateUUID,
  generateVerificationCode,
} from '@shared/utils';
import { UserCrudService } from '@src/modules/user/crud/services';
import { UserNotifyService } from '@src/modules/user/auth/services/user.notify.service';
import process from 'process';

@Injectable()
export class UserAuthService {
  private readonly _logger = new Logger(UserAuthService.name);

  constructor(
    @InjectRepository(UserVerificationEntity)
    private readonly _verificationRepository: Repository<UserVerificationEntity>,
    private readonly _redisService: RedisService,
    private readonly _crudService: UserCrudService,
    private readonly _jwtService: JwtService,
    private readonly _config: ConfigService,
    private readonly _userNotifyService: UserNotifyService,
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

  async register(registerDto: RegisterDto) {
    const existedUser = await this._crudService.findByEmail(registerDto.email);
    if (existedUser) {
      throw new HttpException(
        'Пользователь с таким email уже зарегистрирован.',
        400,
      );
    }

    const user: any = await this._crudService.create(registerDto);

    if (user.isPasswordSet !== undefined) {
      return user;
    }

    try {
      const { email, verificationCode } = await this.sendVerificationCode({
        email: registerDto.email,
      });

      const emailDataConfirm = {
        email,
        code: verificationCode,
      };

      await this._userNotifyService.sendVerificationCodeMail(emailDataConfirm);

      return HttpStatus.ACCEPTED;
    } catch (error) {
      this._logger.error(error, error.stack);
      throw new InternalServerErrorException(error);
    }
  }

  async sendVerificationCode(
    sendVerificationCodeDto: EmailDto,
  ): Promise<VerifyEmailResponseDto> {
    const user = await this._crudService.findByEmail(
      sendVerificationCodeDto.email,
    );
    if (!user) {
      throw new NotFoundException('Пользователь не найден');
    }

    const ONE_MINUTE = 60000;
    const timeSinceLastRefresh =
      Date.now() -
        user.verification.lastEmailVerificationCodeSentAt?.getTime() ?? 0;
    if (timeSinceLastRefresh < ONE_MINUTE) {
      throw new HttpException(
        `Вы сможете повторно выслать код верификации только после ${
          (ONE_MINUTE - timeSinceLastRefresh) / 1000
        } секунд`,
        429,
      );
    }

    try {
      const emailVerificationCode = generateVerificationCode();

      await this._verificationRepository.update(
        { id: user.verification.id },
        { emailVerificationCode, lastEmailVerificationCodeSentAt: new Date() },
      );

      return {
        email: sendVerificationCodeDto.email,
        verificationCode: emailVerificationCode,
      };
    } catch (error) {
      this._logger.error(error, error.stack);
      throw new InternalServerErrorException(error);
    }
  }

  async verifyEmail(verifyEmailDto: VerifyEmailDto): Promise<any | string> {
    const user = await this._crudService.findByEmail(verifyEmailDto.email);
    if (!user) {
      throw new HttpException('User not found', 404);
    }
    if (user.verification.verifiedEmail) {
      return 'Данный email уже прошел верификацию';
    }
    if (
      user.verification.emailVerificationCode !==
      verifyEmailDto.verificationCode
    ) {
      throw new HttpException('Неверный код верификации', 401);
    }

    return await this._verificationRepository.update(
      { id: user.verification.id },
      {
        verifiedEmail: true,
        emailVerificationCode: null,
        lastEmailVerificationCodeSentAt: null,
      },
    );
  }

  async checkTokenExpiration(accessToken: string): Promise<boolean> {
    const payload: any = this._jwtService.decode(accessToken);
    const user = await this._crudService.findByEmail(payload.username);

    if (!user) {
      throw new UnauthorizedException();
    }

    const lastResetMs = user.lastPasswordResetDate.getTime();
    const tokenIssuedMs = payload.iat * 1000;

    return tokenIssuedMs > lastResetMs;
  }

  async validateUser(email: string, password: string): Promise<UserEntity> {
    const user = await this._crudService.findByEmail(email);
    if (!user) {
      return null;
    }

    if (!user.verification.verifiedEmail) {
      throw new HttpException('Email не прошел верификацию', 403);
    }

    if (!user.passwordHash) {
      return null;
    }

    const passwordCorrect = await compareHash(password, user.passwordHash);

    if (passwordCorrect) {
      return user;
    }

    return null;
  }

  async login(email: string, password: string): Promise<TokenPair> {
    const user = await this.validateUser(email, password);
    const payload = { username: user.email, id: user.id };

    const accessToken = this._jwtService.sign(payload);
    const refreshToken = this._jwtService.sign({
      ...payload,
      createdAt: user.createdAt,
    });

    await this._validateTokens(accessToken, refreshToken, user.id);

    return { accessToken, refreshToken, user };
  }

  async logout(accessToken: string): Promise<{ message: string }> {
    const refreshToken = await this._jwtRefreshClient.get(
      `${UserTypes.user}:${accessToken}`,
    );

    await this._deleteTokens(accessToken, refreshToken);

    return {
      message: 'You logout successfully',
    };
  }

  private async _deleteTokens(accessToken: string, refreshToken: string) {
    return await Promise.all([
      this._jwtClient.del(`${UserTypes.user}:${accessToken}`),
      this._jwtRefreshClient.del(`${UserTypes.user}:${refreshToken}`),
    ]);
  }

  private async _validateTokens(accessToken, refreshToken, id) {
    const accessResponse = await this._jwtClient.setex(
      `${UserTypes.user}:${accessToken}`,
      this._config.get('redis.expiresInSeconds'),
      refreshToken,
    );

    const refreshResponse = await this._jwtRefreshClient.setex(
      `${UserTypes.user}:${refreshToken}`,
      this._config.get('redis.refreshExpiresInSeconds'),
      accessToken,
    );

    const eitherFailed = accessResponse !== 'OK' || refreshResponse !== 'OK';

    if (eitherFailed)
      throw new Error(`User storeSession(): unable to set ${id}`);

    return true;
  }

  async sendResetPasswordLink(email: string): Promise<any> {
    const user = await this._crudService.findByEmail(email);
    if (!user) throw new NotFoundException('User Not Found');
    try {
      const passwordVerificationCode = generateUUID();
      await this._verificationRepository.update(
        { id: user.verification.id },
        {
          passwordVerificationCode,
          lastPasswordVerificationCodeSentAt: new Date(),
        },
      );
      const link = `${process.env.CLIENT_URL}/forget-password?key=${passwordVerificationCode}`;
      const passwordDataReset = {
        email,
        link,
      };
      await Promise.all([
        this._userNotifyService.sendResetPasswordLink(passwordDataReset),
      ]);
      return HttpStatus.ACCEPTED;
    } catch (error) {
      this._logger.error(error, error.stack);
      throw new InternalServerErrorException(error);
    }
  }

  async resetPassword(token: string, newPassword: string) {
    const verification = await this._crudService.findByResetToken(token);
    if (!verification.user) {
      throw new NotFoundException('User not found');
    }
    if (verification.passwordVerificationCode !== token) {
      throw new InternalServerErrorException('Invalid token');
    }
    const HALF_MINUTE = 30000;
    const timeSinceLastRefresh =
      Date.now() - verification.lastPasswordVerificationCodeSentAt?.getTime() ??
      0;
    if (timeSinceLastRefresh < HALF_MINUTE) {
      throw new HttpException(
        `You can send another token only after ${
          (HALF_MINUTE - timeSinceLastRefresh) / 1000
        } seconds`,
        429,
      );
    }
    try {
      const passwordHash = await generateHash(newPassword);

      await this._crudService.update(verification.user.id, {
        passwordHash,
        passwordSalt: 'test',
      });

      return this.login(verification.user.email, newPassword);
    } catch (error) {
      this._logger.error(error, error.stack);
      throw new InternalServerErrorException(error);
    }
  }
}
