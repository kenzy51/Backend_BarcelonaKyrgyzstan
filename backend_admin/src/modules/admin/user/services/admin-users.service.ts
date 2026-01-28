import { Injectable } from '@nestjs/common';
import { AdminUsersRepository } from '@modules/admin/user/repositories';
import {
  ListUsersResponseDto,
  StatusUsersDto,
} from '@modules/admin/user/dto/admin.user.dto';
import { UserEntity } from '@src/entities';
import { UsersStatuses } from '@shared/enums';

@Injectable()
export class AdminUsersService {
  constructor(private readonly _adminUsersRepository: AdminUsersRepository) {}

  async listUsers(
    status: UsersStatuses = UsersStatuses.active,
    skip: number = 0,
    take: number = 10,
  ): Promise<ListUsersResponseDto> {
    return this._adminUsersRepository.listUser(skip, take, status);
  }

  async banUsers(archiveUsersDto: StatusUsersDto): Promise<UserEntity[]> {
    const { ids } = archiveUsersDto;
    return await Promise.all(
      ids.map(async (id) => {
        return await this._adminUsersRepository.banUser(id);
      }),
    );
  }

  async activeUsers(activeUsersDto: StatusUsersDto): Promise<UserEntity[]> {
    const { ids } = activeUsersDto;
    return await Promise.all(
      ids.map(async (id) => {
        return await this._adminUsersRepository.activeUser(id);
      }),
    );
  }

  async hardDeleteUsers(id: number): Promise<void> {
    return await this._adminUsersRepository.hardDeleteUser(id);
  }
}
