import { Injectable, NotFoundException } from '@nestjs/common';
import { AdminSchoolManagementsRepository } from '@src/modules/admin/school-management/repositories';
import {
  CreateSchoolManagementsDto,
  ListSchoolManagementsResponseDto,
  StatusSchoolManagementsDto,
  UpdateSchoolManagementsDto,
} from '@src/modules/admin/school-management/dto/admin.school-management.dto';
import { SchoolManagementEntity } from '@src/entities';
import {
  SchoolManagementsStatuses,
  SchoolManagementTypes,
} from '@shared/enums';
import { AdminSchoolsRepository } from '@src/modules/admin/school/repositories';
import { MinioSevrice } from '@src/modules/core/minio/minio.service';
import { getFileName } from '@utils/file.utils';

@Injectable()
export class AdminSchoolManagementsService {
  constructor(
    private readonly _adminSchoolManagementsRepository: AdminSchoolManagementsRepository,
    private readonly _adminSchoolsRepository: AdminSchoolsRepository,
    private readonly _adminMinioService: MinioSevrice,
  ) {}

  async createSchoolManagements(
    createSchoolManagementsDto: CreateSchoolManagementsDto,
  ): Promise<SchoolManagementEntity> {
    const school = await this._adminSchoolsRepository.findById(
      createSchoolManagementsDto.schoolId,
    );
    if (!school)
      throw new NotFoundException(
        `School ${createSchoolManagementsDto.schoolId} doesn't Exists`,
      );
    return this._adminSchoolManagementsRepository.saveSchoolManagement(
      createSchoolManagementsDto,
      school,
    );
  }

  async updateSchoolManagements(
    updateSchoolManagementsDto: UpdateSchoolManagementsDto,
    id: number,
  ): Promise<SchoolManagementEntity> {
    let school;
    const schoolObj = {};
    if (updateSchoolManagementsDto.schoolId) {
      school = await this._adminSchoolsRepository.findById(
        updateSchoolManagementsDto.schoolId,
      );
      if (!school)
        throw new NotFoundException(
          `School ${updateSchoolManagementsDto.schoolId} doesn't Exists`,
        );
      Object.assign(schoolObj, { school });
    }
    return await this._adminSchoolManagementsRepository.updateSchoolManagement(
      id,
      updateSchoolManagementsDto,
      schoolObj,
    );
  }

  async listSchoolManagements(
    status: SchoolManagementsStatuses = SchoolManagementsStatuses.active,
    type?: SchoolManagementTypes,
    skip: number = 0,
    take: number = 10,
  ): Promise<ListSchoolManagementsResponseDto> {
    return this._adminSchoolManagementsRepository.listSchoolManagement(
      skip,
      take,
      status,
      type,
    );
  }

  async archiveSchoolManagements(
    archiveSchoolManagementsDto: StatusSchoolManagementsDto,
  ): Promise<SchoolManagementEntity[]> {
    const { ids } = archiveSchoolManagementsDto;
    return await Promise.all(
      ids.map(async (id) => {
        return await this._adminSchoolManagementsRepository.archiveSchoolManagement(
          id,
        );
      }),
    );
  }

  async activeSchoolManagements(
    activeSchoolManagementsDto: StatusSchoolManagementsDto,
  ): Promise<SchoolManagementEntity[]> {
    const { ids } = activeSchoolManagementsDto;
    return await Promise.all(
      ids.map(async (id) => {
        return await this._adminSchoolManagementsRepository.activeSchoolManagement(
          id,
        );
      }),
    );
  }

  async deleteSchoolManagements(
    deleteSchoolManagementsDto: StatusSchoolManagementsDto,
  ): Promise<SchoolManagementEntity[]> {
    const { ids } = deleteSchoolManagementsDto;
    return await Promise.all(
      ids.map(async (id) => {
        return await this._adminSchoolManagementsRepository.deleteSchoolManagement(
          id,
        );
      }),
    );
  }

  async hardDeleteSchoolManagements(id: number): Promise<void> {
    const project_block = await this._adminSchoolManagementsRepository.findById(
      Number(id),
    );
    await this._adminSchoolManagementsRepository.hardDeleteSchoolManagement(id);
    const file = getFileName(project_block.photo);
    await this._adminMinioService.deleteFile({ file });
  }
}
