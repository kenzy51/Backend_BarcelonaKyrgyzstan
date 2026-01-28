import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { AdminAdminsRepository } from '@modules/admin/admin/repositories';
import { ListAdminsResponseDto } from '@modules/admin/admin/dto/admin.admin.dto';
import { ResetPasswordDto } from '@modules/admin/auth/dto';
import { AdminEntity } from '@src/entities';
import { generateHash } from '@shared/utils';
import { AdminRolesTypes } from '@shared/enums';

@Injectable()
export class AdminAdminsService {
  constructor(private readonly _adminAdminsRepository: AdminAdminsRepository) {}

  async listAdmins(
    skip: number = 0,
    take: number = 10,
  ): Promise<ListAdminsResponseDto> {
    return this._adminAdminsRepository.listAdmin(skip, take);
  }

  async hardDeleteAdmins(id: number): Promise<void> {
    const admin = await this._adminAdminsRepository.findById(id);
    if (!admin) throw new NotFoundException(`Admin не найден`);
    if (admin.role === AdminRolesTypes.superAdmin)
      throw new ConflictException(`You can't delete this admin`);
    return await this._adminAdminsRepository.hardDeleteAdmin(id);
  }

  async resetPassword(
    resetPasswordDto: ResetPasswordDto,
  ): Promise<AdminEntity> {
    const admin = await this._adminAdminsRepository.findById(
      resetPasswordDto.id,
    );
    if (!admin) throw new NotFoundException(`Admin не найден`);
    if (admin.role === AdminRolesTypes.superAdmin)
      throw new ConflictException(`You can't reset password to this admin`);
    const passwordHash = await generateHash(resetPasswordDto.password);
    return await this._adminAdminsRepository.resetPassword(
      resetPasswordDto.id,
      passwordHash,
    );
  }
}
