import { Injectable } from '@nestjs/common';
import { AdminSchoolsRepository } from '@src/modules/admin/school/repositories';
import {
  CreateSchoolsDto,
  ListSchoolsResponseDto,
  UpdateSchoolsDto,
} from '@src/modules/admin/school/dto/admin.school.dto';
import { SchoolEntity } from '@src/entities';
import { SchoolTypes } from '@shared/enums';
import { AdminServiceItemsRepository } from '@modules/admin/service-item/repositories';
import { MinioSevrice } from '@src/modules/core/minio/minio.service';
import { getFileName } from '@utils/file.utils';

@Injectable()
export class AdminSchoolsService {
  constructor(
    private readonly _adminSchoolsRepository: AdminSchoolsRepository,
    private readonly _adminServiceItemsRepository: AdminServiceItemsRepository,
    private readonly _adminMinioService: MinioSevrice,
  ) {}

  async createSchools(
    createSchoolsDto: CreateSchoolsDto,
  ): Promise<SchoolEntity> {
    const serviceItemsPromises = createSchoolsDto.service_items_ids.map(
      async (el) => {
        return await this._adminServiceItemsRepository.findById(el);
      },
    );

    const serviceItems = await Promise.all(serviceItemsPromises);
    return this._adminSchoolsRepository.saveSchool(
      createSchoolsDto,
      serviceItems,
    );
  }

  async updateSchools(
    updateSchoolsDto: UpdateSchoolsDto,
    id: number,
  ): Promise<SchoolEntity> {
    return await this._adminSchoolsRepository.updateSchool(
      id,
      updateSchoolsDto,
    );
  }

  async listSchools(
    skip: number = 0,
    take: number = 10,
    type: SchoolTypes = SchoolTypes.bishkek,
  ): Promise<ListSchoolsResponseDto> {
    return this._adminSchoolsRepository.listSchool(skip, take, type);
  }

  async hardDeleteSchool(id: string): Promise<void> {
    const project_block = await this._adminSchoolsRepository.findById(
      Number(id),
    );
    await this._adminSchoolsRepository.hardDeleteSchool(id);
    for (const item of project_block.images) {
      const file = getFileName(item);
      await this._adminMinioService.deleteFile({ file });
    }
  }
}
