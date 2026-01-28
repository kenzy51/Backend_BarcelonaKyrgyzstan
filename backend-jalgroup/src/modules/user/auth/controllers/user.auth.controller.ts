import {
  Body,
  Controller,
  Get,
  Headers,
  Post,
  Query,
  Req,
  Res,
} from '@nestjs/common';
import {
  EmailDto,
  LoginDto,
  RegisterDto,
  RegisterResponseDto,
  ResetPasswordDto,
  GGAuthDto,
  VerifyEmailDto,
  VerifyEmailResponseDto,
  FBAuthDto,
  YAuthDto,
} from '@src/modules/user/auth/dto';
import { AccessToken } from '@shared/constants';
import { UserAuthService } from '@src/modules/user/auth/services';
import {
  ApiPostLogin,
  ApiPostLogout,
  ApiPostRegister,
  ApiPostResendVerificationCode,
  ApiPostResetPasswordDecorator,
  ApiPostSendPasswordLink,
  ApiPostVerifyEmail,
  ApiRefreshDecorator,
  ApiUserAuth,
} from '@src/modules/user/auth/decorators';
import { Request, Response } from 'express';
import { ConfigService } from '@nestjs/config';
import { CookieTypes } from '@shared/enums';
import { IRefreshPayload } from '@src/modules/auth/interface';
import {
  ApiFacebookAuth,
  ApiGoogleAuth,
} from '../decorators/social-auth.decorator';

@Controller('user/auth')
@ApiUserAuth()
export class UserAuthController {
  constructor(
    private readonly _authService: UserAuthService,
    private readonly _config: ConfigService,
  ) {}

  @Post('register')
  @ApiPostRegister()
  async register(
    @Body() registerDto: RegisterDto,
    @Res() response: Response,
  ): Promise<RegisterResponseDto> {
    const { refreshToken, ...result } = await this._authService.register(
      registerDto,
    );
    this.setCookie(CookieTypes.jwtRefresh, refreshToken, response);
    response.send(result);
    return result;
  }

  @Get('facebook')
  @ApiFacebookAuth()
  async facebookAuth(@Query() fbDto: FBAuthDto, @Res() response: Response) {
    const { refreshToken, ...result } = await this._authService.facebookAuth(
      fbDto,
    );
    this.setCookie(CookieTypes.jwtRefresh, refreshToken, response);
    response.send(result);
    return result;
  }

  @Get('google')
  @ApiGoogleAuth()
  async googleAuth(@Query() googleDto: GGAuthDto, @Res() response: Response) {
    const { refreshToken, ...result } = await this._authService.googleAuth(
      googleDto,
    );
    this.setCookie(CookieTypes.jwtRefresh, refreshToken, response);
    response.send(result);
    return result;
  }

  @Get('yandex')
  @ApiGoogleAuth()
  async yandexAuth(@Query() yandexDto: YAuthDto, @Res() response: Response) {
    const { refreshToken, ...result } = await this._authService.yandexAuth(
      yandexDto,
    );
    this.setCookie(CookieTypes.jwtRefresh, refreshToken, response);
    response.send(result);
    return result;
  }

  @Post('verify-email')
  @ApiPostVerifyEmail()
  async verifyEmail(
    @Body() verifyEmailDto: VerifyEmailDto,
  ): Promise<any | string> {
    return this._authService.verifyEmail(verifyEmailDto);
  }

  @Post('verification-code')
  @ApiPostResendVerificationCode()
  async sendEmailVerification(
    @Body() sendVerificationCodeDto: EmailDto,
  ): Promise<VerifyEmailResponseDto> {
    return this._authService.sendVerificationCode(sendVerificationCodeDto);
  }

  @Post('login')
  @ApiPostLogin()
  async login(
    @Body() loginDto: LoginDto,
    @Res() response: Response,
  ): Promise<AccessToken> {
    const { refreshToken, ...result } = await this._authService.login(
      loginDto.email,
      loginDto.password,
    );
    this.setCookie(CookieTypes.jwtRefresh, refreshToken, response);
    response.send(result);
    return result;
  }

  @Post('logout')
  @ApiPostLogout()
  async logout(@Req() req: Request, @Res() response: Response) {
    const accessToken = req.headers['authorization'].replace('Bearer ', '');
    const result = await this._authService.logout(accessToken);
    this.clearCookie(CookieTypes.jwtRefresh, response);
    response.send(result);
    return result;
  }

  @Post('reset-password/link')
  @ApiPostSendPasswordLink()
  async sendResetPasswordLink(
    @Body() data: EmailDto,
    @Headers('Origin') origin: string,
  ): Promise<string> {
    return this._authService.sendResetPasswordLink(data.email, origin);
  }

  @Post('reset-password')
  @ApiPostResetPasswordDecorator()
  async resetPassword(
    @Body() data: ResetPasswordDto,
    @Res() response: Response,
  ): Promise<AccessToken> {
    const { refreshToken, ...result } = await this._authService.resetPassword(
      data.resetToken,
      data.password,
    );
    this.setCookie(CookieTypes.jwtRefresh, refreshToken, response);
    response.send(result);
    return result;
  }

  @Get('refresh')
  @ApiRefreshDecorator()
  async refresh(
    @Req() req: Request & { user: IRefreshPayload },
    @Res() response: Response,
  ) {
    const { refreshToken, ...result } = await this._authService.refresh(
      req.user.id,
    );
    this.setCookie(CookieTypes.jwtRefresh, refreshToken, response);
    response.send(result);
  }

  private setCookie(name: CookieTypes, payload: string, response: Response) {
    const maxAge =
      this._config.get<number>('jwt.refreshExpiresInSeconds') * 1000;
    const domain = this._config.get<string>('cookie.domain');

    response.cookie(name, payload, {
      maxAge,
      httpOnly: true,
      secure: true,
      domain: domain,
      sameSite: 'lax',
    });
  }

  private clearCookie(name: CookieTypes, response: Response) {
    const domain = this._config.get<string>('cookie.domain');
    response.clearCookie(name, {
      path: '/',
      secure: true,
      domain: domain,
    });
  }
}
