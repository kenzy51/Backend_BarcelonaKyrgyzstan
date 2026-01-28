import { Injectable } from '@nestjs/common';
import { AdminManagementsRepository } from '@src/modules/admin/management/repositories';
import {
  CreateManagementsDto,
  ListManagementsResponseDto,
  StatusManagementsDto,
  UpdateManagementsDto,
} from '@src/modules/admin/management/dto/admin.management.dto';
import { ManagementEntity } from '@src/entities';
import { ManagementsStatuses, ManagementTypes } from '@shared/enums';
import { MinioSevrice } from '@src/modules/core/minio/minio.service';
import { getFileName } from '@utils/index';

@Injectable()
export class AdminManagementsService {
  constructor(
    private readonly _adminManagementsRepository: AdminManagementsRepository,
    private readonly _adminMinioService: MinioSevrice,
  ) {}

  async createManagements(
    createManagementsDto: CreateManagementsDto,
  ): Promise<ManagementEntity> {
    return this._adminManagementsRepository.saveManagement(
      createManagementsDto,
    );
  }

  async updateManagements(
    updateManagementsDto: UpdateManagementsDto,
    id: number,
  ): Promise<ManagementEntity> {
    return await this._adminManagementsRepository.updateManagement(
      id,
      updateManagementsDto,
    );
  }

  async listManagements(
    status: ManagementsStatuses = ManagementsStatuses.active,
    type?: ManagementTypes,
    skip: number = 0,
    take: number = 10,
  ): Promise<ListManagementsResponseDto> {
    return this._adminManagementsRepository.listManagement(
      skip,
      take,
      status,
      type,
    );
  }

  async archiveManagements(
    archiveManagementsDto: StatusManagementsDto,
  ): Promise<ManagementEntity[]> {
    const { ids } = archiveManagementsDto;
    return await Promise.all(
      ids.map(async (id) => {
        return await this._adminManagementsRepository.archiveManagement(id);
      }),
    );
  }

  async activeManagements(
    activeManagementsDto: StatusManagementsDto,
  ): Promise<ManagementEntity[]> {
    const { ids } = activeManagementsDto;
    return await Promise.all(
      ids.map(async (id) => {
        return await this._adminManagementsRepository.activeManagement(id);
      }),
    );
  }

  async deleteManagements(
    deleteManagementsDto: StatusManagementsDto,
  ): Promise<ManagementEntity[]> {
    const { ids } = deleteManagementsDto;
    return await Promise.all(
      ids.map(async (id) => {
        return await this._adminManagementsRepository.deleteManagement(id);
      }),
    );
  }

  async hardDeleteManagements(id: number): Promise<void> {
    const management = await this._adminManagementsRepository.findById(id);
    await this._adminManagementsRepository.hardDeleteManagement(id);
    const file = getFileName(management.photo);
    await this._adminMinioService.deleteFile({ file });
  }
}
