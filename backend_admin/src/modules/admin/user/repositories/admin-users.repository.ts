import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { UserEntity } from '@src/entities';
import { ListUsersResponseDto } from '@src/modules/admin/user/dto/admin.user.dto';
import { UsersStatuses } from '@shared/enums';
import { omit } from 'lodash';

@Injectable()
export class AdminUsersRepository {
  constructor(
    @InjectRepository(UserEntity)
    private readonly _userRepository: Repository<UserEntity>,
  ) {}

  async listUser(
    skip: number,
    take: number,
    status: UsersStatuses,
  ): Promise<ListUsersResponseDto> {
    const [user, amount] = await this._userRepository.findAndCount({
      skip,
      take,
      where: { status },
      relations: ['verification'],
      order: { createdAt: 'DESC' },
    });
    return {
      amount,
      items: user.map((el) => {
        return omit({ ...el }, ['passwordHash', 'lastPasswordResetDate']);
      }),
    };
  }

  async findById(id: number): Promise<UserEntity> {
    const user = this._userRepository.findOne({
      where: { id },
      relations: ['verification'],
    });
    const result = await Promise.race([user]);
    return omit({ ...result }, ['passwordHash', 'lastPasswordResetDate']);
  }

  async banUser(id: number): Promise<UserEntity> {
    await this._userRepository.update(id, {
      status: UsersStatuses.banned,
      updatedAt: new Date(),
    });
    return this.findById(id);
  }

  async activeUser(id: number): Promise<UserEntity> {
    await this._userRepository.update(id, {
      status: UsersStatuses.active,
      updatedAt: new Date(),
    });
    return this.findById(id);
  }

  async hardDeleteUser(id: number): Promise<void> {
    await this._userRepository.delete(id);
  }
}
