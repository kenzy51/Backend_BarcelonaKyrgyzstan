import { Body, Controller, Post, Request } from '@nestjs/common';
import {
  EmailDto,
  LoginDto,
  RegisterDto,
  RegisterResponseDto,
  ResetPasswordDto,
  VerifyEmailDto,
  VerifyEmailResponseDto,
} from '@src/modules/user/auth/dto';
import { TokenPair } from '@shared/constants';
import { UserAuthService } from '@src/modules/user/auth/services';
import {
  ApiPostLogin,
  ApiPostLogout,
  ApiPostRegister,
  ApiPostResendVerificationCode,
  ApiPostResetPasswordDecorator,
  ApiPostSendPasswordLink,
  ApiPostVerifyEmail,
  ApiUserAuth,
} from '@src/modules/user/auth/decorators';

@Controller('user/auth')
@ApiUserAuth()
export class UserAuthController {
  constructor(private readonly _authService: UserAuthService) {}

  @Post('register')
  @ApiPostRegister()
  async register(
    @Body() registerDto: RegisterDto,
  ): Promise<RegisterResponseDto> {
    return this._authService.register(registerDto);
  }

  @Post('verify-email')
  @ApiPostVerifyEmail()
  async verifyEmail(
    @Body() verifyEmailDto: VerifyEmailDto,
  ): Promise<any | string> {
    return this._authService.verifyEmail(verifyEmailDto);
  }

  @Post('resend-verification-code')
  @ApiPostResendVerificationCode()
  async sendEmailVerification(
    @Body() sendVerificationCodeDto: EmailDto,
  ): Promise<VerifyEmailResponseDto> {
    return this._authService.sendVerificationCode(sendVerificationCodeDto);
  }

  @Post('login')
  @ApiPostLogin()
  async login(@Body() loginDto: LoginDto): Promise<TokenPair> {
    return this._authService.login(loginDto.email, loginDto.password);
  }

  @Post('logout')
  @ApiPostLogout()
  async logout(@Request() req: Request) {
    const accessToken = req.headers['authorization'].replace('Bearer ', '');
    return this._authService.logout(accessToken);
  }

  @Post('reset-password/link')
  @ApiPostSendPasswordLink()
  async sendResetPasswordLink(@Body() data: EmailDto): Promise<string> {
    return this._authService.sendResetPasswordLink(data.email);
  }

  @Post('reset-password')
  @ApiPostResetPasswordDecorator()
  async resetPassword(@Body() data: ResetPasswordDto): Promise<TokenPair> {
    return this._authService.resetPassword(data.resetToken, data.password);
  }
}
