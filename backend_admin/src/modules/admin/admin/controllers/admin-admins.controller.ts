import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Query,
} from '@nestjs/common';
import {
  ApiAdminAdmins,
  ApiGetListAdminsDecorator,
  ApiGetAdminsIdDecorator,
  ApiPostResetPasswordAdminsDecorator,
} from '@modules/admin/admin/decorators';
import { AdminAdminsService } from '@modules/admin/admin/services';
import {
  ListAdminsResponseDto,
  AdminsQuery,
} from '@modules/admin/admin/dto/admin.admin.dto';
import { ApiDeleteHardAdminsDecorator } from '@modules/admin/admin/decorators';
import { ResetPasswordDto } from '@modules/admin/auth/dto';
import { AdminEntity } from '@src/entities';

@Controller('admin/admins')
@ApiAdminAdmins()
export class AdminAdminsController {
  constructor(private readonly _adminService: AdminAdminsService) {}

  @ApiGetListAdminsDecorator()
  @Get()
  async listAdmins(
    @Query() query: AdminsQuery,
  ): Promise<ListAdminsResponseDto> {
    return this._adminService.listAdmins(query.skip, query.limit);
  }

  @ApiGetAdminsIdDecorator()
  @Get(':id')
  async findAdminsById(): Promise<void> {}

  @ApiDeleteHardAdminsDecorator()
  @Delete('/delete/:id')
  async hardDeleteAdmins(@Param('id') id: number): Promise<void> {
    return this._adminService.hardDeleteAdmins(id);
  }

  @Post('reset-password')
  @ApiPostResetPasswordAdminsDecorator()
  async resetPassword(
    @Body() resetPasswordDto: ResetPasswordDto,
  ): Promise<AdminEntity> {
    return await this._adminService.resetPassword(resetPasswordDto);
  }
}
