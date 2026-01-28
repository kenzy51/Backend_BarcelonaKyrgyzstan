import {
  Controller,
  Get,
  Query,
  Req,
  UseGuards,
  Patch,
  Body,
  Post,
  Put,
} from '@nestjs/common';
import { UserEntity } from '@src/entities';
import {
  ApiGetProfile,
  ApiPatchProfile,
  ApiReadAllReplyComment,
  ApiReplacePassword,
  ApiReplyComment,
  ApiUserCrud,
} from '@src/modules/user/crud/decorators';
import { JwtAuthGuardRedis } from '@src/modules/auth/guards';
import { UserCrudService } from '../services';
import { GetReplayDto, PasswordReplaceDto, UpdateUserDto } from '../dto';
import { Request } from 'express';
import { UserRequest } from '@shared/dto';
import { MinioSevrice } from '@src/modules/minio/services';

@Controller('user')
@ApiUserCrud()
@UseGuards(JwtAuthGuardRedis)
export class UserCrudController {
  constructor(
    private readonly _userService: UserCrudService,
    private _minioService: MinioSevrice,
  ) {}

  @Get('profile')
  @ApiGetProfile()
  async findProfile(@Req() req: Request & UserRequest): Promise<UserEntity> {
    return this._userService.getProfile(req.user.id);
  }

  @Put('profile')
  @ApiPatchProfile()
  async updateProfile(
    @Body() dto: UpdateUserDto,
    @Req() req: Request & UserRequest,
  ): Promise<UserEntity> {
    return this._userService.updateProfile(dto, req.user.id);
  }

  @Get('reply')
  @ApiReplyComment()
  async getReplay(
    @Query() getReplayDto: GetReplayDto,
    @Req() { user }: Request & UserRequest,
  ) {
    return this._userService.getReplay(user.id, getReplayDto);
  }

  @ApiReadAllReplyComment()
  @Patch('read-all-reply')
  async readallReply(@Req() { user }: UserRequest) {
    return this._userService.readAllReply(user.id);
  }

  @ApiReplacePassword()
  @Patch('password-replace')
  async replacePass(
    @Body() replacePassDto: PasswordReplaceDto,
    @Req() { user }: UserRequest,
  ) {
    return this._userService.replacePassword(replacePassDto, user);
  }

  @Post('email-replace')
  async replaceEmail() {
    // @Req() { user }: UserRequest, // @Body() replaceEmailDto: PasswordReplaceDto,
    // return this._userService.replaceEmail(replaceEmailDto, userInfo);
  }
}
