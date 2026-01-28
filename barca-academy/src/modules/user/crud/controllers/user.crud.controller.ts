import { Controller, Get, Request } from '@nestjs/common';
import { UserEntity } from '@src/entities';
import { UserCrudService } from '@src/modules/user/crud/services';
import { ApiGetProfile, ApiUserCrud } from '@src/modules/user/crud/decorators';

@Controller('user')
@ApiUserCrud()
export class UserCrudController {
  constructor(private readonly _crudService: UserCrudService) {}

  @Get('profile')
  @ApiGetProfile()
  async findProfile(@Request() req): Promise<UserEntity> {
    return this._crudService.findById(req.user.id);
  }
}
