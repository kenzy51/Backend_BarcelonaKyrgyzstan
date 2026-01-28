import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { SchoolEntity, SchoolManagementEntity } from '@src/entities';
import {
  CreateSchoolManagementsDto,
  ListSchoolManagementsResponseDto,
  UpdateSchoolManagementsDto,
} from '@src/modules/admin/school-management/dto/admin.school-management.dto';
import {
  SchoolManagementsStatuses,
  SchoolManagementTypes,
} from '@shared/enums';
import { omitValue } from '@shared/utils';

@Injectable()
export class AdminSchoolManagementsRepository {
  constructor(
    @InjectRepository(SchoolManagementEntity)
    private readonly _schoolManagementRepository: Repository<SchoolManagementEntity>,
  ) {}

  async saveSchoolManagement(
    createSchoolManagementDto: CreateSchoolManagementsDto,
    school: SchoolEntity,
  ): Promise<SchoolManagementEntity> {
    const schoolManagement = await omitValue(createSchoolManagementDto, [
      'schoolId',
    ]);
    return this._schoolManagementRepository.save({
      ...schoolManagement,
      school,
      status: SchoolManagementsStatuses.active,
    });
  }

  async updateSchoolManagement(
    id: number,
    updateSchoolManagementDto: UpdateSchoolManagementsDto,
    schoolObj: {
      school?: SchoolEntity;
    },
  ): Promise<SchoolManagementEntity> {
    const schoolManagement = await omitValue(updateSchoolManagementDto, [
      'schoolId',
    ]);
    const data = { ...schoolManagement, updatedAt: new Date() };
    await this._schoolManagementRepository.update(id, {
      ...data,
      school: schoolObj.school,
    });
    return this.findById(id);
  }

  async listSchoolManagement(
    skip: number,
    take: number,
    status: SchoolManagementsStatuses,
    school_management_type?: SchoolManagementTypes,
  ): Promise<ListSchoolManagementsResponseDto> {
    const [schoolManagement, amount] =
      await this._schoolManagementRepository.findAndCount({
        skip,
        take,
        where: { status, school_management_type },
        order: { createdAt: 'DESC' },
      });
    return {
      amount,
      items: schoolManagement,
    };
  }

  async findById(id: number): Promise<SchoolManagementEntity> {
    return this._schoolManagementRepository.findOneBy({ id });
  }

  async archiveSchoolManagement(id: number): Promise<SchoolManagementEntity> {
    await this._schoolManagementRepository.update(id, {
      status: SchoolManagementsStatuses.archieved,
      updatedAt: new Date(),
    });
    return this.findById(id);
  }

  async activeSchoolManagement(id: number): Promise<SchoolManagementEntity> {
    await this._schoolManagementRepository.update(id, {
      status: SchoolManagementsStatuses.active,
      updatedAt: new Date(),
    });
    return this.findById(id);
  }

  async deleteSchoolManagement(id: number): Promise<SchoolManagementEntity> {
    await this._schoolManagementRepository.update(id, {
      status: SchoolManagementsStatuses.deleted,
      updatedAt: new Date(),
    });
    return this.findById(id);
  }

  async hardDeleteSchoolManagement(id: number): Promise<void> {
    await this._schoolManagementRepository.delete(id);
  }
}
