import { Body, Controller, Get, Patch, Query } from '@nestjs/common';
import {
  ApiAdminUsers,
  ApiGetListUsersDecorator,
  ApiGetUsersIdDecorator,
  ApiPatchActiveUsersDecorator,
  ApiPatchArchiveUsersDecorator,
} from '@modules/admin/user/decorators';
import { AdminUsersService } from '@modules/admin/user/services';
import {
  ListUsersResponseDto,
  StatusUsersDto,
  UsersQuery,
} from '@modules/admin/user/dto/admin.user.dto';
import { UserEntity } from '@src/entities';

@Controller('admin/users')
@ApiAdminUsers()
export class AdminUsersController {
  constructor(private readonly _userService: AdminUsersService) {}

  @ApiGetListUsersDecorator()
  @Get()
  async listUsers(@Query() query: UsersQuery): Promise<ListUsersResponseDto> {
    return this._userService.listUsers(query.status, query.skip, query.limit);
  }

  @ApiGetUsersIdDecorator()
  @Get(':id')
  async findUsersById(): Promise<void> {}

  @ApiPatchArchiveUsersDecorator()
  @Patch('/ban')
  async banUsers(@Body() banUsersDto: StatusUsersDto): Promise<UserEntity[]> {
    return this._userService.banUsers(banUsersDto);
  }

  @ApiPatchActiveUsersDecorator()
  @Patch('/active')
  async activeUsers(
    @Body() activeUsersDto: StatusUsersDto,
  ): Promise<UserEntity[]> {
    return this._userService.activeUsers(activeUsersDto);
  }
}
