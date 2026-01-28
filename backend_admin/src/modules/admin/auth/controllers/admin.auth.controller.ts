import {
  ApiAdminAuth,
  ApiPostAdminLogin,
  ApiPostRegister,
} from '@src/modules/admin/auth/decorators';
import { Body, Controller, Get, Post, Req, Res } from '@nestjs/common';
import { AdminAuthService } from '@src/modules/admin/auth/services';
import { LoginAdminDto, RegisterDto } from '@src/modules/admin/auth/dto';
import { AccessToken } from '@constants/index';
import { Request, Response } from 'express';
import { ConfigService } from '@nestjs/config';
import { ApiBearerAuth } from '@nestjs/swagger';
import { CookieTypes } from '@shared/enums/jwt-cookie.type';
import { ApiRefreshDecorator } from '../decorators/refresh.decorator';
import { AdminEntity } from '@src/entities';

@Controller('admin/auth')
@ApiAdminAuth()
export class AdminAuthController {
  constructor(
    private readonly _authService: AdminAuthService,
    private readonly _config: ConfigService,
  ) {}
  @Post('login')
  @ApiPostAdminLogin()
  async login(
    @Body() loginDto: LoginAdminDto,
    @Res() response: Response,
  ): Promise<AccessToken> {
    const { refreshToken, ...result } = await this._authService.login(
      loginDto.username,
      loginDto.password,
    );
    const expires = new Date(
      Date.now() + this._config.get('jwt.refreshExpiresInSeconds') * 1000,
    );
    response.cookie(CookieTypes.RTSecure, refreshToken, {
      httpOnly: true,
      secure: true,
      expires,
    });
    response.send(result);
    return result;
  }

  @Post('logout')
  @ApiBearerAuth()
  async logout(@Req() req: Request, @Res() response: Response) {
    const accessToken = req.headers['authorization'].replace('Bearer ', '');
    response.cookie(CookieTypes.RTSecure, '');
    const result = await this._authService.logout(accessToken);
    response.send(result);
    return result;
  }

  @Get('refresh')
  @ApiRefreshDecorator()
  async refresh(@Req() req: Request, @Res() response: Response) {
    const { refreshToken, ...result } = await this._authService.refresh(
      req.cookies[CookieTypes.RTSecure],
    );
    this.setCookie(CookieTypes.RTSecure, refreshToken, response);
    response.send(result);
  }

  private setCookie(name: CookieTypes, payload: string, response: Response) {
    const maxAge =
      this._config.get<number>('jwt.refreshExpiresInSeconds') * 1000;
    const domain = this._config.get<string>('cookie.domain');

    response.cookie(name, payload, {
      httpOnly: true,
      maxAge,
      secure: true,
      domain: domain,
      sameSite: 'none',
    });
  }

  @Post('register')
  @ApiPostRegister()
  async register(@Body() registerDto: RegisterDto): Promise<AdminEntity> {
    return await this._authService.register(registerDto);
  }
}
