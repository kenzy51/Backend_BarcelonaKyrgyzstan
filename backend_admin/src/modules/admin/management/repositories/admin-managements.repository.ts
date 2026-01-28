import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { ManagementEntity } from '@src/entities';
import {
  CreateManagementsDto,
  ListManagementsResponseDto,
  UpdateManagementsDto,
} from '@src/modules/admin/management/dto/admin.management.dto';
import { ManagementsStatuses, ManagementTypes } from '@shared/enums';
import { ManagementsStatusesDto } from '@shared/dto/common.dto';

@Injectable()
export class AdminManagementsRepository {
  constructor(
    @InjectRepository(ManagementEntity)
    private readonly _managementRepository: Repository<ManagementEntity>,
  ) {}

  async saveManagement(
    createManagementDto: CreateManagementsDto,
  ): Promise<ManagementEntity> {
    return this._managementRepository.save({
      ...createManagementDto,
      status: ManagementsStatuses.active,
    });
  }

  async updateManagement(
    id: number,
    updateManagementDto: UpdateManagementsDto | ManagementsStatusesDto,
  ): Promise<ManagementEntity> {
    const data = { ...updateManagementDto, updatedAt: new Date() };
    await this._managementRepository.update(id, {
      ...data,
    });
    return this.findById(id);
  }

  async listManagement(
    skip: number,
    take: number,
    status: ManagementsStatuses,
    management_type?: ManagementTypes,
  ): Promise<ListManagementsResponseDto> {
    const [management, amount] = await this._managementRepository.findAndCount({
      skip,
      take,
      where: { status, management_type },
      order: { createdAt: 'DESC' },
    });
    return {
      amount,
      items: management,
    };
  }

  async findById(id: number): Promise<ManagementEntity> {
    return this._managementRepository.findOneBy({ id });
  }

  async archiveManagement(id: number): Promise<ManagementEntity> {
    await this._managementRepository.update(id, {
      status: ManagementsStatuses.archieved,
      updatedAt: new Date(),
    });
    return this.findById(id);
  }

  async activeManagement(id: number): Promise<ManagementEntity> {
    await this._managementRepository.update(id, {
      status: ManagementsStatuses.active,
      updatedAt: new Date(),
    });
    return this.findById(id);
  }

  async deleteManagement(id: number): Promise<ManagementEntity> {
    await this._managementRepository.update(id, {
      status: ManagementsStatuses.deleted,
      updatedAt: new Date(),
    });
    return this.findById(id);
  }

  async hardDeleteManagement(id: number): Promise<void> {
    await this._managementRepository.delete(id);
  }

  async moveManagement(
    id: number,
    management_type: ManagementTypes,
  ): Promise<ManagementEntity> {
    await this._managementRepository.update(id, {
      management_type,
    });
    return this.findById(id);
  }
}
