import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { UserRepository } from '../../repositories';
import { UserEntity } from '@src/entities';
import { RegisterDto } from '../../auth/dto';
import { CreateUser } from '../../auth/types';
import {
  GetReplayDto,
  PasswordReplaceDto,
  ReplyCommentResponseDto,
  UpdateUserDto,
} from '../dto';
import { UsersStatuses } from '@shared/enums';
import { IAccessPayload } from '@src/modules/auth/interface';
import { Cron, CronExpression } from '@nestjs/schedule';
import { compareHash, generateHash } from '@shared/utils';
import { AuthProvider } from '@constants/auth.constants';
import { errorNameEnum } from '@constants/error';

@Injectable()
export class UserCrudService {
  constructor(private readonly _userRepository: UserRepository) {}

  async getProfile(id: number) {
    return this._userRepository.findById(id);
  }

  async createUser(registerDto: RegisterDto): Promise<UserEntity> {
    const currentDate = new Date();
    const { provider, ...payload } = registerDto;
    const userBody: CreateUser = {
      ...payload,
      lastPasswordResetDate: currentDate,
      status: UsersStatuses.active,
      providers: [provider || AuthProvider.local],
      destructAt: new Date(new Date().setHours(currentDate.getHours() + 1)),
    };

    const user = await this._userRepository.creteUser(userBody);
    const verification = await this._userRepository.createVerification(
      user,
      registerDto.email_verified,
    );
    await this._userRepository.update(user.id, { verification });
    return this._userRepository.findById(user.id);
  }

  async getReplay(
    id: number,
    { skip = 0, limit = 10 }: GetReplayDto,
  ): Promise<ReplyCommentResponseDto> {
    return this._userRepository.getReplay(id, skip, limit);
  }

  async readAllReply(userId: number) {
    await this._userRepository.readAllReply(userId);
    return this._userRepository.getReplay(userId, 0, 10);
  }

  async replacePassword(dto: PasswordReplaceDto, { id }: IAccessPayload) {
    const user = await this._userRepository.findById(id);
    if (!user) throw new NotFoundException(errorNameEnum.USER_NOT_FOUND);
    if (!(await compareHash(dto.oldPassword, user.passwordHash)))
      throw new BadRequestException(errorNameEnum.WRONG_OLD_PASSWORD);
    const passwordHash = await generateHash(dto.newPassword);
    this._userRepository.update(id, { passwordHash });
    return { status: 'successfully' };
  }

  async updateProfile(dto: UpdateUserDto, userId: number) {
    return this._userRepository.update(userId, dto);
  }

  @Cron(CronExpression.EVERY_10_MINUTES)
  private async userRemove() {
    const users = await this._userRepository.expireUserRegistration();
    for (const user of users) {
      this._userRepository.remove(user);
    }
  }
}
