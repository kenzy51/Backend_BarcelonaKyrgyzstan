import {
  ApiAdminAuth,
  ApiPostAdminLogin,
} from '@src/modules/admin/auth/decorators';
import { Body, Controller, Post, Req } from '@nestjs/common';
import { AdminAuthService } from '@src/modules/admin/auth/services';
import { LoginAdminDto } from '@src/modules/admin/auth/dto';
import { TokenPair } from '@shared/constants';

@Controller('admin/auth')
@ApiAdminAuth()
export class AdminAuthController {
  constructor(private readonly _authService: AdminAuthService) {}
  @Post('login')
  @ApiPostAdminLogin()
  async login(@Body() loginDto: LoginAdminDto): Promise<TokenPair> {
    return this._authService.login(loginDto.username, loginDto.password);
  }

  @Post('logout')
  async logout(@Req() req: Request) {
    const accessToken = req.headers['authorization'].replace('Bearer ', '');
    return this._authService.logout(accessToken);
  }
}
