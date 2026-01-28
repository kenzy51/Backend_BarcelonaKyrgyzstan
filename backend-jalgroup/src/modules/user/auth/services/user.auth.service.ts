import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  HttpException,
  HttpStatus,
  Injectable,
  InternalServerErrorException,
  Logger,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import axios, { AxiosResponse } from 'axios';
import { Repository } from 'typeorm';
import { RedisService } from '@liaoliaots/nestjs-redis';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import qs from 'qs';
import Redis from 'ioredis';

import { UserEntity, UserVerificationEntity } from '@src/entities';
import {
  EmailDto,
  FBAuthDto,
  GGAuthDto,
  RegisterDto,
  VerifyEmailDto,
  VerifyEmailResponseDto,
  YAuthDto,
} from '@src/modules/user/auth/dto';
import { AuthProvider, TokenPair } from '@shared/constants';
import { UserTypes, UsersStatuses } from '@shared/enums';
import {
  compareHash,
  generateHash,
  generateUUID,
  generateVerificationCode,
} from '@shared/utils';
import { UserCrudService } from '@src/modules/user/crud/services';
import { UserNotifyService } from '@src/modules/user/auth/services/user.notify.service';
import { IAccessPayload, IRefreshPayload } from '@src/modules/auth/interface';
import process from 'process';
import { UserRepository } from '../../repositories';
import { errorNameEnum } from '@constants/error';

@Injectable()
export class UserAuthService {
  private readonly _logger = new Logger(UserAuthService.name);

  constructor(
    @InjectRepository(UserVerificationEntity)
    private readonly _verificationRepository: Repository<UserVerificationEntity>,
    private readonly _redisService: RedisService,
    private readonly _crudService: UserCrudService,
    private readonly _userRepository: UserRepository,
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

  async register(registerDto: RegisterDto): Promise<TokenPair> {
    const existedUser = await this._userRepository.findByEmail(
      registerDto.email,
    );
    if (!existedUser || !existedUser.verification.verifiedEmail) {
      throw new NotFoundException(errorNameEnum.EMAIL_NOT_CONFIRMED);
    }
    if (existedUser.destructAt < new Date()) {
      await this._userRepository.remove(existedUser);
      throw new BadRequestException(
        errorNameEnum.REGISTRATION_TIME_HAS_EXPIRED,
      );
    }
    if (existedUser.verification.registered) {
      throw new ConflictException(errorNameEnum.EMAIL_ALREADY_REGISTERED);
    }
    const { password, ...payload } = registerDto;
    const passwordHash = await generateHash(password);
    const updateUser = await this._userRepository.update(existedUser.id, {
      ...payload,
      destructAt: null,
      passwordHash,
    });
    await this._verificationRepository.update(updateUser.verification.id, {
      registered: true,
    });
    try {
      const payload: IAccessPayload = {
        username: updateUser.name,
        lastname: updateUser.lastname,
        email: updateUser.email,
        id: updateUser.id,
      };
      const { accessToken, refreshToken } = this.generateTokenPair(payload);
      await this._setTokensInRedis(accessToken, refreshToken);
      return { accessToken, refreshToken };
    } catch (error) {
      this._logger.error(error, error.stack);
      throw new InternalServerErrorException(error);
    }
  }

  async googleAuth({ token, type }: GGAuthDto) {
    if (type !== 'Bearer')
      throw new BadRequestException(errorNameEnum.INVALID_TOKEN_TYPE);
    let response: AxiosResponse;
    try {
      response = await axios.get(
        `https://www.googleapis.com/oauth2/v3/userinfo?access_token=${token}`,
      );
    } catch (e) {
      throw new ForbiddenException(errorNameEnum.INVALID_ACCESS_TOKEN);
    }

    const {
      email,
      sub: gg_id,
      given_name: name,
      family_name: lastname,
      email_verified,
    } = response.data;

    if (!email) throw new NotFoundException(errorNameEnum.EMAIL_NOT_FOUND);

    let user = await this._userRepository.findByEmailOrSocialId(
      email,
      gg_id,
      AuthProvider.google,
    );
    if (user) {
      const isSaveProvider = user.providers.includes(AuthProvider.google);
      if (!isSaveProvider) {
        await this._userRepository.update(user.id, {
          gg_id,
          providers: user.providers.concat(AuthProvider.google),
        });
      }
      return this.getUserAccess(user);
    }

    user = await this._crudService.createUser({
      name,
      lastname,
      email,
      email_verified,
      provider: AuthProvider.google,
      gg_id,
    });

    return this.getUserAccess(user);
  }

  async facebookAuth({ token }: FBAuthDto) {
    let response: AxiosResponse;
    try {
      response = await axios.get(
        `https://graph.facebook.com/me?access_token=${token}`,
      );
    } catch (e) {
      throw new ForbiddenException(errorNameEnum.INVALID_ACCESS_TOKEN);
    }

    const {
      email,
      id: fb_id,
      first_name: name,
      last_name: lastname,
    } = response.data;

    if (!email) throw new NotFoundException(errorNameEnum.EMAIL_NOT_FOUND);

    let user = await this._userRepository.findByEmailOrSocialId(
      email,
      fb_id,
      AuthProvider.google,
    );

    if (user) {
      const isSaveProvider = user.providers.includes(AuthProvider.facebook);
      if (!isSaveProvider) {
        await this._userRepository.update(user.id, {
          fb_id,
          providers: user.providers.concat(AuthProvider.facebook),
        });
      }
      return this.getUserAccess(user);
    }

    user = await this._crudService.createUser({
      name,
      lastname,
      email,
      email_verified: true,
      provider: AuthProvider.google,
      fb_id,
    });

    return this.getUserAccess(user);
  }

  async yandexAuth({ code }: YAuthDto) {
    try {
      const data = qs.stringify({
        grant_type: 'authorization_code',
        code,
        client_id: this._config.get('yandex.clientID'),
        client_secret: this._config.get('yandex.clientSecret'),
      });

      const response = await axios
        .post('https://oauth.yandex.ru/token', data, {
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
        })
        .then();

      if (response.status !== 200) {
        throw new ForbiddenException(errorNameEnum.INVALID_ACCESS_TOKEN);
      }
      const { access_token } = response.data;
      const profileResponse = await axios
        .get('https://login.yandex.ru/info', {
          headers: {
            Authorization: `Bearer ${access_token}`,
          },
        })
        .then((error) => error);

      if (profileResponse.status !== 200) {
        throw new ForbiddenException(errorNameEnum.INVALID_ACCESS_TOKEN);
      }

      const {
        display_name,
        emails: [email],
        client_id: y_id,
      } = profileResponse.data;

      console.log(profileResponse.data);

      if (!email) throw new NotFoundException(errorNameEnum.EMAIL_NOT_FOUND);

      const existsUser = await this._userRepository.findByEmailOrSocialId(
        email,
        y_id,
        AuthProvider.yandex,
      );
      if (existsUser) {
        const isSaveProvider = existsUser.providers.includes(
          AuthProvider.yandex,
        );
        if (!isSaveProvider) {
          await this._userRepository.update(existsUser.id, {
            providers: existsUser.providers.concat(AuthProvider.yandex),
          });
        }
        return this.getUserAccess(existsUser);
      }

      const [name, lastname] = display_name.split(',');

      const createUser = await this._crudService.createUser({
        name,
        lastname,
        email,
        email_verified: true,
        provider: AuthProvider.yandex,
        y_id,
      });

      return this.getUserAccess(createUser);
    } catch (error) {
      throw new HttpException(
        errorNameEnum.INVALID_ACCESS_TOKEN,
        error.response.status,
      );
    }
  }

  async sendVerificationCode(
    sendVerificationCodeDto: EmailDto,
  ): Promise<VerifyEmailResponseDto> {
    let user = await this._userRepository.findByEmail(
      sendVerificationCodeDto.email,
    );
    if (!user) {
      user = await this._crudService.createUser(sendVerificationCodeDto);
    }
    const ONE_MINUTE = 60000;
    const timeSinceLastRefresh =
      Date.now() -
        user.verification?.lastEmailVerificationCodeSentAt?.getTime() ?? 0;
    if (timeSinceLastRefresh < ONE_MINUTE) {
      const timeUntilReRequest = Math.round(
        (ONE_MINUTE - timeSinceLastRefresh) / 1000,
      );
      throw new HttpException(
        {
          name: errorNameEnum.MANY_VALIDATION_CODE_REQUESTS,
          info: timeUntilReRequest,
        },
        429,
      );
    }

    try {
      const emailVerificationCode = generateVerificationCode();
      if (process.env.NODE_ENV === 'production') {
        this._userNotifyService.sendVerificationCodeMail({
          email: sendVerificationCodeDto.email,
          code: emailVerificationCode,
        });
      } else {
        console.log(emailVerificationCode);
      }
      const date = new Date();
      await this._verificationRepository.update(
        { id: user.verification.id },
        {
          emailVerificationCode,
          lastEmailVerificationCodeSentAt: date,
        },
      );
      date.setMinutes(date.getMinutes() + 1);
      return {
        email: sendVerificationCodeDto.email,
        nextCodeRequest: date,
      };
    } catch (error) {
      this._logger.error(error, error.stack);
      throw new InternalServerErrorException(error);
    }
  }

  async verifyEmail(verifyEmailDto: VerifyEmailDto): Promise<any | string> {
    const user = await this._userRepository.findByEmail(verifyEmailDto.email);
    if (!user) {
      throw new NotFoundException(errorNameEnum.USER_NOT_FOUND);
    }
    if (user.destructAt && user.destructAt.getTime() < Date.now()) {
      await this._userRepository.remove(user);
      throw new BadRequestException(errorNameEnum.EMAIL_CONFIRMATION_TIMED_OUT);
    }
    if (user.verification.verifiedEmail) {
      throw new ConflictException(errorNameEnum.EMAIL_ALREADY_CONFIRMED);
    }
    if (
      user.verification.emailVerificationCode !==
      verifyEmailDto.verificationCode
    ) {
      throw new UnauthorizedException(errorNameEnum.INVALID_CODE);
    }
    try {
      await this._verificationRepository.update(
        { id: user.verification.id },
        {
          verifiedEmail: true,
          emailVerificationCode: null,
          lastEmailVerificationCodeSentAt: null,
        },
      );
      return {
        message: 'Your email successfully verified',
        success: true,
      };
    } catch (error) {
      throw new HttpException({ message: error.message, success: false }, 500);
    }
  }

  async checkUserValid(accessToken: string): Promise<boolean> {
    const payload: any = this._jwtService.decode(accessToken);
    const user = await this._userRepository.findById(payload.id);
    this.validateUserStatus(user);
    return true;
  }

  async validateUser(email: string, password: string): Promise<UserEntity> {
    const user = await this._userRepository.findByEmail(email);

    if (!user || !user?.verification?.verifiedEmail) {
      throw new ForbiddenException(errorNameEnum.WRONG_LOGIN);
    }

    if (!user.passwordHash) {
      throw new ForbiddenException(errorNameEnum.LOGIN_FAILED);
    }

    const passwordCorrect = await compareHash(password, user.passwordHash);

    if (!passwordCorrect) {
      throw new ForbiddenException(errorNameEnum.WRONG_LOGIN);
    }

    return user;
  }

  async login(email: string, password: string): Promise<TokenPair> {
    const user = await this.validateUser(email, password);
    return this.getUserAccess(user);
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

  async refresh(id: number) {
    const user = await this._userRepository.findById(id);
    if (!user) throw new NotFoundException(errorNameEnum.USER_NOT_FOUND);
    const payload: IAccessPayload = {
      username: user.name,
      lastname: user.lastname,
      email: user.email,
      id: user.id,
    };

    const { accessToken, refreshToken } = this.generateTokenPair(payload);

    await this._setTokensInRedis(accessToken, refreshToken);

    return { accessToken, refreshToken };
  }

  private async _deleteTokens(accessToken: string, refreshToken: string) {
    return await Promise.all([
      this._jwtClient.del(`${UserTypes.user}:${accessToken}`),
      this._jwtRefreshClient.del(`${UserTypes.user}:${refreshToken}`),
    ]);
  }

  private async _setTokensInRedis(accessToken: string, refreshToken: string) {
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

    if (eitherFailed) throw new Error(errorNameEnum.LOGIN_FAILED);

    return true;
  }

  async sendResetPasswordLink(email: string, origin: string): Promise<any> {
    const user = await this._userRepository.findByEmail(email);
    if (!user) throw new NotFoundException(errorNameEnum.USER_NOT_FOUND);
    try {
      const HALF_MINUTE = 30000;
      const timeSinceLastRefresh =
        Date.now() -
          user.verification?.lastPasswordVerificationCodeSentAt?.getTime() ??
        Date.now();
      if (timeSinceLastRefresh < HALF_MINUTE) {
        const timeUntilReRequest = Math.round(
          (HALF_MINUTE - timeSinceLastRefresh) / 1000,
        );
        throw new HttpException(
          {
            name: errorNameEnum.MANY_VALIDATION_CODE_REQUESTS,
            info: timeUntilReRequest,
          },
          429,
        );
      }
      const passwordVerificationCode = generateUUID();
      await this._verificationRepository.update(
        { id: user.verification.id },
        {
          passwordVerificationCode,
          lastPasswordVerificationCodeSentAt: new Date(),
        },
      );
      const link = `${origin}/forget-password?key=${passwordVerificationCode}`;
      const passwordDataReset = {
        email,
        link,
      };
      if (process.env.NODE_ENV === 'production') {
        await Promise.all([
          this._userNotifyService.sendResetPasswordLink(passwordDataReset),
        ]);
      } else {
        console.log(passwordDataReset.link);
      }
      return HttpStatus.ACCEPTED;
    } catch (error) {
      this._logger.error(error.error, error);
      throw new InternalServerErrorException(error);
    }
  }

  async resetPassword(token: string, newPassword: string) {
    const user = await this._userRepository.findByResetToken(token);
    if (
      !user ||
      !user.verification ||
      user.verification.passwordVerificationCode !== token
    ) {
      throw new BadRequestException(errorNameEnum.INVALID_ACCESS_TOKEN);
    }

    const isSaveProvider = user.providers.includes(AuthProvider.local);
    if (!isSaveProvider) {
      await this._userRepository.update(user.id, {
        providers: user.providers.concat(AuthProvider.local),
      });
    }
    try {
      const passwordHash = await generateHash(newPassword);
      user.verification.passwordVerificationCode = null;
      await this._userRepository.update(user.id, {
        passwordHash,
        verification: user.verification,
      });

      return this.login(user.email, newPassword);
    } catch (error) {
      this._logger.error(error, error.stack);
      throw new InternalServerErrorException(error);
    }
  }

  private async getUserAccess(user: UserEntity) {
    this.validateUserStatus(user);
    const payload: IAccessPayload = {
      username: user.name,
      lastname: user.lastname,
      email: user.email,
      id: user.id,
    };

    const { accessToken, refreshToken } = this.generateTokenPair(payload);

    await this._setTokensInRedis(accessToken, refreshToken);

    return { accessToken, refreshToken };
  }

  private generateTokenPair(payload: IAccessPayload): TokenPair {
    const accessToken = this._jwtService.sign(payload, {
      secret: this._config.get('jwt.secretAccess'),
    });
    const refreshPayload: IRefreshPayload = {
      ...payload,
      createdAt: new Date(),
    };
    const refreshToken = this._jwtService.sign(refreshPayload, {
      secret: this._config.get('jwt.secretRefresh'),
      expiresIn: this._config.get('jwt.refreshExpiresInSeconds'),
    });

    return { accessToken, refreshToken };
  }

  protected validateUserStatus(user: UserEntity) {
    if (!user) throw new UnauthorizedException();
    if (user.status === UsersStatuses.banned)
      throw new ForbiddenException(errorNameEnum.USER_BANNED);
    if (user.status === UsersStatuses.deleted)
      throw new ForbiddenException(errorNameEnum.USER_DELETED);
  }
}
