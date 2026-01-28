import { Injectable, NotFoundException } from '@nestjs/common';
import { Not, Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { AdminEntity } from '@src/entities';
import { ListAdminsResponseDto } from '@src/modules/admin/admin/dto/admin.admin.dto';
import { omit } from 'lodash';
import { AdminRolesTypes } from '@shared/enums';

@Injectable()
export class AdminAdminsRepository {
  constructor(
    @InjectRepository(AdminEntity)
    private readonly _adminRepository: Repository<AdminEntity>,
  ) {}

  async listAdmin(skip: number, take: number): Promise<ListAdminsResponseDto> {
    const [admin, amount] = await this._adminRepository.findAndCount({
      skip,
      take,
      where: { role: Not(AdminRolesTypes.superAdmin) },
      order: { createdAt: 'DESC' },
    });
    return {
      amount,
      items: admin.map((el) => {
        return omit({ ...el }, ['passwordHash', 'lastPasswordResetDate']);
      }),
    };
  }

  async findById(id: number): Promise<AdminEntity> {
    const admin = await this._adminRepository.findOne({
      where: { id },
    });
    if (!admin) throw new NotFoundException(`Admin не найден`);
    const result = await Promise.race([admin]);
    return omit({ ...result }, ['passwordHash', 'lastPasswordResetDate']);
  }

  async hardDeleteAdmin(id: number): Promise<void> {
    await this._adminRepository.delete(id);
  }

  async resetPassword(id: number, passwordHash: string): Promise<AdminEntity> {
    await this._adminRepository.update(id, { passwordHash });
    return this.findById(id);
  }
}
